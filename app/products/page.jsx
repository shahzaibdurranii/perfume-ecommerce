import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";
import ProductsPageClient from "./ProductsPageClient";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { serialize } from "@/lib/utils";

export const revalidate = 86400;

export const metadata = {
  title: "All Perfumes, Oils & Bottles in Karachi | Buy Online Pakistan",
  description:
    "Browse our dynamic catalog of authentic perfume oils, impressions, glass bottles, and packaging at Premium Perfume Store in Bottle Gali, Saddar, Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/products`,
  },
};

const getCachedProductsPageData = unstable_cache(
  async () => {
    try {
      const [products, categories] = await Promise.all([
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
          select: {
            id: true,
            name: true,
            slug: true,
            parentId: true,
            parent: { select: { id: true, name: true, slug: true } },
            children: { where: { isActive: true }, select: { id: true } },
          },
        }),
      ]);
      return { products, categories };
    } catch (err) {
      console.error("Products page data fetch error:", err);
      return { products: [], categories: [] };
    }
  },
  ["products-page-catalog"],
  { revalidate: 86400, tags: ["products", "categories"] }
);

export default async function ProductsPage() {
  const { products, categories } = await getCachedProductsPageData();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "All Products" },
  ];

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Breadcrumbs items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold)] font-medium">
            Curated Fragrances &amp; Packaging
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            Our Complete Collection
          </h1>
          <div className="luxury-divider" />
        </div>

        <Suspense fallback={<div className="min-h-[400px]" />}>
          <ProductsPageClient initialProducts={serialize(products)} categories={serialize(categories)} />
        </Suspense>
      </div>
    </main>
  );
}
