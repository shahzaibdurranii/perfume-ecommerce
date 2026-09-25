import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import BrandCard from "@/components/BrandCard";

export default function BrandSection({ brands = [] }) {
  // Only render if there are actual dynamic brands from the database
  if (!Array.isArray(brands) || brands.length === 0) {
    return null;
  }

  const displayBrands = brands.slice(0, 8);

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 scroll-reveal">
        <div>
          <div className="inline-flex items-center gap-2 text-[var(--color-gold)] text-xs uppercase tracking-[0.25em] font-semibold mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Prestigious Fragrance Houses</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            Shop by Brand
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Explore authentic impressions and inspired perfume oils from world-renowned perfumers
          </p>
        </div>

        <Link
          href="/brands"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-gold)] hover:text-black font-semibold transition-colors shrink-0"
        >
          <span>View All Brands</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 scroll-reveal-group">
        {displayBrands.map((brand) => (
          <BrandCard key={brand.id || brand.slug} brand={brand} />
        ))}
      </div>
    </section>
  );
}
