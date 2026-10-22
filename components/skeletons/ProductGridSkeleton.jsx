/**
 * ProductGridSkeleton — Luxury storefront catalog skeleton
 * Used for /products, /categories/[slug], /brands/[designer], and /new-arrivals
 */
export default function ProductGridSkeleton({
  title = "Our Complete Collection",
  subtitle = "Curated Fragrances & Packaging",
  showToolbar = true,
  cardCount = 8,
}) {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
        </div>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2 pt-2">
          <div className="h-3.5 w-44 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-9 w-72 md:w-88 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider !my-3 opacity-30" />
        </div>

        {/* Toolbar & Filter Bar */}
        {showToolbar && (
          <div className="luxury-card p-3.5 sm:p-4 bg-white border border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
            <div className="h-9 w-full sm:w-80 rounded-xs skeleton-shimmer" />
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <div className="h-9 w-36 rounded-xs skeleton-shimmer" />
              <div className="h-9 w-36 rounded-xs skeleton-shimmer" />
            </div>
          </div>
        )}

        {/* Product Cards Grid — Pixel-identical replica of ProductCard */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: cardCount }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col bg-white border border-gray-150 rounded-lg overflow-hidden h-full shadow-2xs"
            >
              {/* Aspect Square Image container */}
              <div className="relative aspect-square w-full bg-gray-100 overflow-hidden skeleton-shimmer">
                {/* Single minimal badge placeholder */}
                <div className="absolute top-2.5 left-2.5 h-4 w-12 rounded-full bg-gray-200/80" />
              </div>

              {/* Card Details */}
              <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between space-y-2">
                <div className="space-y-1.5">
                  {/* Category/brand subtitle */}
                  <div className="h-3 w-20 rounded-xs skeleton-shimmer" />

                  {/* Title */}
                  <div className="h-4 w-4/5 rounded-xs skeleton-shimmer mt-1" />

                  {/* Star Rating line */}
                  <div className="flex items-center gap-1 pt-0.5">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <div key={s} className="w-2.5 h-2.5 rounded-2xs bg-amber-200" />
                      ))}
                    </div>
                    <div className="h-2.5 w-6 rounded-xs skeleton-shimmer" />
                  </div>
                </div>

                {/* Pricing & CTA placeholder */}
                <div className="pt-2 border-t border-gray-100 space-y-2.5">
                  <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
                  <div className="h-8 w-full rounded-md skeleton-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
