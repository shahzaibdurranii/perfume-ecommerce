import Link from "next/link";
import { SITE_CONFIG, generateBreadcrumbSchema } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductGridPagination from "@/components/ProductGridPagination";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { serialize } from "@/lib/utils";

export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const brands = await prisma.brand.findMany({
      where: { isActive: true },
      select: { slug: true },
    });
    return brands.map((brand) => ({ designer: brand.slug }));
  } catch (error) {
    console.error("Error generating static params for brands:", error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { designer: designerSlug } = await params;

  try {
    const dbBrand = await prisma.brand.findFirst({
      where: {
        OR: [{ slug: designerSlug }, { id: designerSlug }],
      },
    });

    if (dbBrand) {
      return {
        title: dbBrand.seoTitle || `${dbBrand.name} Perfumes & Fragrances in Pakistan | Premium Perfume Store`,
        description: dbBrand.seoDescription || dbBrand.description || `Browse authentic ${dbBrand.name} perfumes, attars, and luxury fragrance impressions in Karachi, Pakistan.`,
        alternates: {
          canonical: `${SITE_CONFIG.domain}/brands/${dbBrand.slug}`,
        },
      };
    }
  } catch (err) {
    console.warn("Brand metadata query error:", err);
  }

  return { title: "Brand Not Found" };
}

export default async function BrandPage({ params }) {
  const { designer: designerSlug } = await params;

  let dbBrand = null;
  try {
    dbBrand = await prisma.brand.findFirst({
      where: {
        OR: [{ slug: designerSlug }, { id: designerSlug }],
      },
      include: {
        products: {
          where: { status: "PUBLISHED", isActive: true },
          include: {
            images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
            variants: { where: { isActive: true }, orderBy: { price: "asc" } },
            category: { select: { id: true, name: true, slug: true } },
            reviews: { where: { status: "APPROVED" }, select: { rating: true } },
          },
          orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
          take: 1000,
        },
      },
    });
  } catch (err) {
    console.warn("Brand fetch error:", err);
  }

  if (!dbBrand) {
    notFound();
  }

  const brandName = dbBrand.name;
  const brandDescription = dbBrand.description;
  const brandLogo = dbBrand.logo;
  const dynamicProductsList = dbBrand.products || [];

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Shop by Brand", href: "/brands" },
    { name: brandName },
  ];

  const brandSchema = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brandName,
    url: `${SITE_CONFIG.domain}/brands/${designerSlug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(brandSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
        }}
      />
      <main className="bg-[var(--color-ivory)] min-h-screen">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header Banner */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            {brandLogo ? (
              <div className="w-24 h-24 rounded-full border border-gray-200 bg-white p-3 mx-auto mb-4 flex items-center justify-center shadow-xs overflow-hidden">
                <img
                  src={brandLogo}
                  alt={brandName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ) : (
              <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                Designer Collection
              </p>
            )}

            <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-4">
              {brandName}
            </h1>
            <div className="luxury-divider" />

            <p className="text-[var(--color-text-secondary)] mt-4 leading-relaxed text-sm">
              {brandDescription ||
                `Explore our curated collection of authentic perfume oils inspired by ${brandName}. Available at Premium Perfume Store in Bottle Gali, Saddar, Karachi.`}
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link href="/products" className="btn-luxury">
                Browse Catalog
              </Link>
              <Link href="/brands" className="btn-luxury btn-luxury-dark">
                All Brands
              </Link>
            </div>
          </div>

          {/* Product Grid */}
          {dynamicProductsList.length > 0 ? (
            <ProductGridPagination
              products={serialize(
                dynamicProductsList.map((product) => ({
                  ...product,
                  brand: product.brand || { name: brandName },
                }))
              )}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
            />
          ) : (
            <div className="text-center py-20 bg-white border border-[var(--color-border)] p-8 max-w-lg mx-auto">
              <p className="text-sm font-medium text-gray-800">
                No products currently published under {brandName}.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Products assigned to this brand in the Admin panel will appear here automatically.
              </p>
              <Link href="/products" className="mt-4 inline-block btn-luxury btn-luxury-dark text-xs">
                Browse All Fragrances
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
