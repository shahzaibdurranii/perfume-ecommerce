import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandCard({ brand }) {
  const countText = brand._count?.products !== undefined
    ? `${brand._count.products} ${brand._count.products === 1 ? "Fragrance" : "Fragrances"}`
    : brand.count || "Fragrance Collection";

  const initials = (brand.name || "BR")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group luxury-card bg-white border border-[var(--color-border)] rounded-xs p-5 sm:p-6 flex flex-col justify-between hover:border-[var(--color-gold)]/60 transition-all duration-400 relative overflow-hidden h-full min-h-[260px] sm:min-h-[280px]"
    >
      {/* Top Logo Chamber */}
      <div>
        <div className="h-32 sm:h-36 w-full bg-gradient-to-b from-[#FAF8F5] to-[#F3EFE7] border border-gray-100/80 rounded-xs flex items-center justify-center p-4 group-hover:border-amber-200/80 transition-colors relative overflow-hidden">
          {/* Circular logo container centered inside the rectangle */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white border border-[var(--color-border-light)] group-hover:border-[var(--color-gold)]/60 shadow-xs flex items-center justify-center p-3.5 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 shrink-0">
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-full object-contain filter group-hover:contrast-110 transition-all duration-500"
              />
            ) : (
              <span className="font-serif font-light text-2xl tracking-widest text-[var(--color-gold)]">
                {initials}
              </span>
            )}
          </div>
        </div>

        {/* Brand Information */}
        <div className="pt-4 text-center space-y-1.5">
          <h3 className="font-serif font-medium text-base sm:text-lg text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-1">
            {brand.name}
          </h3>

          <p className="text-xs text-[var(--color-text-secondary)] font-light line-clamp-2 leading-relaxed min-h-[32px]">
            {brand.description || "Prestige designer impressions, rare oils & artisanal blends."}
          </p>
        </div>
      </div>

      {/* Bottom Footer Action */}
      <div className="pt-4 mt-2 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[11px] font-medium tracking-wide text-gray-500 bg-[var(--color-ivory)] border border-gray-200/80 px-2.5 py-0.5 rounded-full group-hover:border-amber-200 transition-colors">
          {countText}
        </span>

        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-gold)] group-hover:text-gray-900 transition-colors">
          <span>Explore</span>
          <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        </span>
      </div>

      {/* Subtle Gold Accent Bottom Highlight */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center" />
    </Link>
  );
}
