import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function FeaturedCategorySection({ category }) {
  if (!category) return null;

  const products = category.products || [];
  const totalCount = category._count?.products ?? products.length;

  return (
    <section className="py-6 sm:py-14 px-3.5 sm:px-6 max-w-7xl mx-auto border-t border-[var(--color-border-light)]">
      {/* Centered Category Section Header */}
      <div className="text-center mb-5 sm:mb-8 max-w-2xl mx-auto scroll-reveal">
        <div className="inline-flex items-center justify-center text-[#1f3c2a] text-[11px] uppercase tracking-wider font-bold mb-1">
          <span>Featured Collection</span>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">
          {category.name}
        </h2>
        {category.description ? (
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl mx-auto leading-relaxed">
            {category.description}
          </p>
        ) : (
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Curated fragrances and signature creations from our {category.name} collection
          </p>
        )}
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="bg-white border border-[var(--color-border)] p-10 text-center rounded-lg shadow-2xs space-y-3 scroll-reveal max-w-md mx-auto">
          <Layers className="w-10 h-10 text-gray-300 mx-auto stroke-1" />
          <p className="text-sm font-sans text-gray-700">
            Products for {category.name} are being stocked.
          </p>
          <Link
            href={`/categories/${category.slug}`}
            prefetch={false}
            className="inline-block text-xs uppercase tracking-wider text-[#1f3c2a] font-semibold hover:underline"
          >
            Visit Category Page &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 scroll-reveal-group">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Centered View All Action */}
      {products.length > 0 && (
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href={`/categories/${category.slug}`}
            prefetch={false}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#1f3c2a] text-[#1f3c2a] hover:bg-[#1f3c2a] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 group"
          >
            <span>
              View All {category.name} {totalCount > 0 ? `(${totalCount})` : ""}
            </span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}
    </section>
  );
}
