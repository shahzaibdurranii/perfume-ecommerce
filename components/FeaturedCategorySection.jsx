import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function FeaturedCategorySection({ category }) {
  if (!category) return null;

  const products = category.products || [];
  const totalCount = category._count?.products ?? products.length;

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto border-t border-[var(--color-border-light)]">
      {/* Category Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 scroll-reveal">
        <div>
          <div className="inline-flex items-center text-[var(--color-gold)] text-xs uppercase tracking-[0.25em] font-semibold mb-2">
            <span>Featured Category</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            {category.name}
          </h2>
          {category.description ? (
            <p className="text-sm text-[var(--color-text-secondary)] mt-1.5 max-w-2xl leading-relaxed">
              {category.description}
            </p>
          ) : (
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              Curated fragrances and signature creations from our {category.name} collection
            </p>
          )}
        </div>

        <Link
          href={`/categories/${category.slug}`}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-gold)] hover:text-black font-semibold transition-colors shrink-0"
        >
          <span>
            View All {category.name} {totalCount > 0 ? `(${totalCount})` : ""}
          </span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="bg-white border border-[var(--color-border)] p-10 text-center rounded-xs shadow-2xs space-y-3 scroll-reveal">
          <Layers className="w-10 h-10 text-gray-300 mx-auto stroke-1" />
          <p className="text-sm font-serif text-gray-700">
            Products for {category.name} are being stocked.
          </p>
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block text-xs uppercase tracking-wider text-[var(--color-gold)] font-semibold hover:underline"
          >
            Visit Category Page &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 scroll-reveal-group">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Bottom Category Link Button */}
      <div className="text-center mt-10">
        <Link
          href={`/categories/${category.slug}`}
          className="btn-luxury btn-luxury-outline inline-flex items-center gap-2 text-xs"
        >
          <span>Explore All {category.name} Scents</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
