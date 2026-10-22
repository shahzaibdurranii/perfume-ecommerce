/**
 * ProductDetailSkeleton — Luxury single product page skeleton (/product/[slug])
 * Replicates ProductPageClient layout exactly
 */
export default function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-36 rounded-xs skeleton-shimmer" />
        </div>

        {/* 2-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left Column: Gallery */}
          <div className="space-y-4">
            <div className="w-full aspect-square rounded-xs border border-[var(--color-border)] bg-white overflow-hidden skeleton-shimmer" />
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-20 h-20 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer shrink-0"
                />
              ))}
            </div>
          </div>

          {/* Right Column: Information & Actions */}
          <div className="space-y-6">
            {/* Brand & Category */}
            <div className="flex items-center gap-2">
              <div className="h-4 w-20 rounded-2xs skeleton-shimmer" />
              <div className="h-4 w-24 rounded-2xs skeleton-shimmer" />
            </div>

            {/* Product Title */}
            <div className="space-y-2">
              <div className="h-8 md:h-10 w-4/5 rounded-xs skeleton-shimmer" />
              <div className="h-8 md:h-10 w-2/3 rounded-xs skeleton-shimmer" />
            </div>

            {/* Rating Stars */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div key={s} className="w-3.5 h-3.5 rounded-2xs bg-amber-200" />
                ))}
              </div>
              <div className="h-3.5 w-28 rounded-xs skeleton-shimmer" />
            </div>

            {/* Price Box */}
            <div className="flex items-baseline gap-4 border-y border-[var(--color-border)] py-4">
              <div className="h-8 w-36 rounded-xs skeleton-shimmer" />
              <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
            </div>

            {/* Variants / Size Selector */}
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
              <div className="flex flex-wrap gap-2.5">
                <div className="h-10 w-28 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                <div className="h-10 w-28 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                <div className="h-10 w-28 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="space-y-2">
              <div className="h-4 w-20 rounded-xs skeleton-shimmer" />
              <div className="h-10 w-32 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
            </div>

            {/* Action Buttons: Add to Cart & Buy Now */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="h-12 flex-1 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
              <div className="h-12 flex-1 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
            </div>

            {/* WhatsApp Order Button */}
            <div className="h-11 w-full rounded-xs bg-emerald-600/30 skeleton-shimmer" />

            {/* Trust & Guarantee Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[var(--color-border)]">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-3 bg-white border border-[var(--color-border)] rounded-xs flex items-center gap-2.5"
                >
                  <div className="w-6 h-6 rounded-full skeleton-shimmer shrink-0" />
                  <div className="space-y-1 flex-1">
                    <div className="h-3 w-16 rounded-2xs skeleton-shimmer" />
                    <div className="h-2.5 w-20 rounded-2xs skeleton-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
