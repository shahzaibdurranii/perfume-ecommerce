import prisma from "@/lib/prisma";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBreadcrumbSchema } from "@/lib/seo";
import DirectoryClient from "./DirectoryClient";

export const revalidate = 86400; // Cached for 24 hours, refreshed via ISR on admin update

export const metadata = {
  title: "Fragrance Directory & Complete Perfume Index | Bottle Gali Karachi",
  description:
    "Explore our complete A–Z directory of 500+ authentic perfume oils, designer impressions, traditional attars, and Arabian bakhoor at Premium Perfume Store in Bottle Gali, Saddar, Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/fragrance-directory`,
  },
  openGraph: {
    title: "Fragrance Directory & Complete Perfume Index | Bottle Gali Karachi",
    description:
      "A–Z catalog of 500+ concentrated perfume oils, designer impressions, and attars supplied from Bottle Gali, Karachi.",
    url: `${SITE_CONFIG.domain}/fragrance-directory`,
    type: "website",
  },
};

export default async function FragranceDirectoryPage() {
  const [categories, brands, products] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true },
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.brand.findMany({
      where: { isActive: true },
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { name: "asc" },
    }),
    prisma.product.findMany({
      where: { status: "PUBLISHED", isActive: true },
      select: {
        id: true,
        name: true,
        slug: true,
        sku: true,
        basePrice: true,
        unitOfMeasure: true,
        brand: { select: { name: true, slug: true } },
        category: { select: { name: true, slug: true } },
      },
      orderBy: { name: "asc" },
    }),
  ]);

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Fragrance Directory" },
  ];

  // Schema.org CollectionPage & ItemList for maximum crawlability
  const directorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Complete Fragrance Directory & Brand Index",
    description:
      "Complete A–Z index of 500+ perfume oils and designer impressions at Premium Perfume Store, Bottle Gali, Saddar, Karachi.",
    url: `${SITE_CONFIG.domain}/fragrance-directory`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.slice(0, 100).map((prod, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_CONFIG.domain}/product/${prod.slug}`,
        name: prod.name,
      })),
    },
  };

  const serializedCategories = categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    count: c._count?.products || 0,
  }));

  const serializedBrands = brands.map((b) => ({
    id: b.id,
    name: b.name,
    slug: b.slug,
    count: b._count?.products || 0,
  }));

  const serializedProducts = products.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    sku: p.sku || "",
    price: Number(p.basePrice) || 0,
    unit: p.unitOfMeasure || "",
    brandName: p.brand?.name || "",
    brandSlug: p.brand?.slug || "",
    categoryName: p.category?.name || "",
    categorySlug: p.category?.slug || "",
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(directorySchema),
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

        <DirectoryClient
          categories={serializedCategories}
          brands={serializedBrands}
          products={serializedProducts}
        />
      </main>
    </>
  );
}

