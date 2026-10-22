import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import prisma from "@/lib/prisma";
import { Award, Package } from "lucide-react";
import BrandCard from "@/components/BrandCard";

export const revalidate = 86400;

export const metadata = {
  title: "Shop Perfumes by Brand — Master Perfumers & Luxury Houses",
  description:
    "Explore our complete list of prestigious perfume brands and designer impressions. Authentic fragrance oils and artisanal creations at Premium Perfume Store, Karachi.",
  alternates: { canonical: `${SITE_CONFIG.domain}/brands` },
};

export default async function BrandsPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Shop by Brand" },
  ];

  // Fetch only dynamic active brands from the database
  let brands = [];
  try {
    brands = await prisma.brand.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: { products: true },
        },
      },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
      take: 200,
    });
  } catch (err) {
    console.warn("Brands query error:", err);
  }

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      <Breadcrumbs items={breadcrumbItems} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="text-center mb-12">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3 font-medium flex items-center justify-center gap-1.5">
            <Award size={14} />
            <span>World-Class Fragrance Houses</span>
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-4">
            Shop by Brand
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-light">
            Explore our curated directory of prestigious fragrance brands, designer houses, and master perfumers. Discover your signature impression.
          </p>
        </div>

        {brands.length === 0 ? (
          <div className="max-w-md mx-auto bg-white border border-[var(--color-border)] p-12 text-center rounded-xs shadow-2xs space-y-4">
            <Package className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
            <h2 className="text-base font-serif font-medium text-gray-800">
              Brand Directory Being Curated
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              Our curated collection of world-renowned brands and artisanal fragrance houses is being updated. Explore our complete live fragrance catalog below.
            </p>
            <Link
              href="/products"
              className="inline-block px-5 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-semibold uppercase tracking-wider transition-colors rounded-xs"
            >
              Browse All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 scroll-reveal-group">
            {brands.map((brand) => (
              <BrandCard key={brand.id || brand.slug} brand={brand} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
