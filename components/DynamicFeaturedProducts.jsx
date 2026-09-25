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
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 scroll-reveal">
        <div>
          {badgeText && (
            <div className="inline-flex items-center text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] font-semibold mb-2">
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-gold)] hover:text-black font-semibold transition-colors"
        >
          <span>{viewAllText}</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 scroll-reveal-group">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
