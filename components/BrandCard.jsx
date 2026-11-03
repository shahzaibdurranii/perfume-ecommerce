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
      prefetch={false}
      className="group flex flex-col justify-between bg-white border border-gray-150 hover:border-gray-300 rounded-lg p-3.5 sm:p-5 hover:shadow-md transition-all duration-300 relative overflow-hidden h-full min-h-[220px] sm:min-h-[250px]"
    >
      {/* Top Logo Chamber */}
      <div>
        <div className="h-28 sm:h-34 w-full bg-gray-50 border border-gray-100 rounded-md flex items-center justify-center p-3 sm:p-4 transition-colors relative overflow-hidden">
          {/* Circular logo container centered inside the rectangle */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border border-gray-200 shadow-2xs flex items-center justify-center p-2.5 sm:p-3 overflow-hidden transition-transform duration-500 group-hover:scale-105 shrink-0">
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-full object-contain filter group-hover:contrast-105 transition-all duration-300"
              />
            ) : (
              <span className="font-semibold text-lg sm:text-xl tracking-wider text-[#1f3c2a]">
                {initials}
              </span>
            )}
          </div>
        </div>

        {/* Brand Information */}
        <div className="pt-3 sm:pt-4 text-center space-y-1">
          <h3 className="font-semibold text-sm sm:text-base text-gray-900 group-hover:text-[#1f3c2a] transition-colors line-clamp-1">
            {brand.name}
          </h3>

          <p className="text-[11px] sm:text-xs text-gray-500 font-normal line-clamp-2 leading-relaxed min-h-[28px] sm:min-h-[32px]">
            {brand.description || "Prestige designer impressions, rare oils & artisanal blends."}
          </p>
        </div>
      </div>

      {/* Bottom Footer Action */}
      <div className="pt-3 mt-2 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[11px] font-medium tracking-wide text-gray-500 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full">
          {countText}
        </span>

        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#1f3c2a] group-hover:text-[var(--color-gold)] transition-colors">
          <span>Explore</span>
          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
