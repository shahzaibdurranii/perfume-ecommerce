import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";
import NewArrivalsClient from "./NewArrivalsClient";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { serialize } from "@/lib/utils";

export const revalidate = 86400;

export const metadata = {
  title: "New Perfume Arrivals & Fresh Releases | Premium Perfume Store Karachi",
  description:
    "Explore newly released luxury fragrances, impression oils, artisanal attar, and designer perfume bottles at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Order online with nationwide delivery.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/new-arrivals`,
  },
  openGraph: {
    title: "New Perfume Arrivals & Fresh Releases | Premium Perfume Store",
    description:
      "Explore the latest luxury fragrance releases, pure perfume oils, and bottles in Karachi. Nationwide delivery.",
    url: `${SITE_CONFIG.domain}/new-arrivals`,
    type: "website",
  },
};

const getCachedNewArrivalsPageData = unstable_cache(
  async () => {
    try {
      const [products, categories, brands] = await Promise.all([
        prisma.product.findMany({
          where: { status: "PUBLISHED", isActive: true },
          orderBy: { createdAt: "desc" },
          take: 1000,
          select: {
            id: true,
            name: true,
            slug: true,
            sku: true,
            shortDescription: true,
            basePrice: true,
            compareAtPrice: true,
            stock: true,
            isNewArrival: true,
            isBestSeller: true,
            featured: true,
            unitOfMeasure: true,
            createdAt: true,
            categoryId: true,
            category: { select: { id: true, name: true, slug: true } },
            brand: { select: { id: true, name: true, slug: true } },
            images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
            variants: {
              where: { isActive: true },
              select: { id: true, price: true, stock: true },
            },
            reviews: { where: { status: "APPROVED" }, select: { rating: true } },
          },
        }),
        prisma.category.findMany({
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          select: { id: true, name: true, slug: true },
        }),
        prisma.brand.findMany({
          where: { isActive: true },
          orderBy: { name: "asc" },
          select: { id: true, name: true, slug: true },
        }),
      ]);
      return { products, categories, brands };
    } catch (err) {
      console.error("New arrivals page data fetch error:", err);
      return { products: [], categories: [], brands: [] };
    }
  },
  ["new-arrivals-page-catalog"],
  { revalidate: 86400, tags: ["products", "categories", "brands"] }
);

export default async function NewArrivalsPage() {
  const { products, categories, brands } = await getCachedNewArrivalsPageData();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "New Arrivals" },
  ];

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Breadcrumbs items={breadcrumbs} />

        {/* Luxury Hero Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold)] font-medium">
            ✦ Artisanal Releases &amp; Fresh Arrivals ✦
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            New Arrivals
          </h1>
          <p className="text-xs text-gray-500 max-w-lg mx-auto leading-relaxed">
            Discover our latest fragrance creations, imported essences, and luxury flacons fresh from Bottle Gali, Saddar, Karachi.
          </p>
          <div className="luxury-divider !my-3" />
        </div>

        {/* Interactive New Arrivals Catalog Client */}
        <Suspense fallback={<div className="min-h-[400px]" />}>
          <NewArrivalsClient
            initialProducts={serialize(products)}
            categories={serialize(categories)}
            brands={serialize(brands)}
          />
        </Suspense>
      </div>
    </main>
  );
}
