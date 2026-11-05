import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function DynamicFeaturedProducts({
  products = [],
  title = "Featured Creations",
  subtitle = "Handcrafted essences, premium attars, and luxury fragrance bottles",
  badgeText = "Curated Releases",
  viewAllHref = "/products",
  viewAllText = "View All Products",
}) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="py-6 sm:py-14 px-3.5 sm:px-6 max-w-7xl mx-auto">
      {/* Centered Heading */}
      <div className="text-center mb-5 sm:mb-8 max-w-2xl mx-auto">
        {badgeText && (
          <div className="inline-flex items-center justify-center text-[#1f3c2a] text-[11px] uppercase tracking-wider font-bold mb-1">
            <span>{badgeText}</span>
          </div>
        )}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 scroll-reveal-group">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Centered Action Link */}
      {viewAllHref && (
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href={viewAllHref}
            prefetch={false}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#1f3c2a] text-[#1f3c2a] hover:bg-[#1f3c2a] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 group"
          >
            <span>{viewAllText}</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}
    </section>
  );
}
