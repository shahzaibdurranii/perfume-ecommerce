/**
 * CartSkeleton — Luxury cart loading skeleton matching app/cart/page.jsx
 */
export default function CartSkeleton() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
        </div>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-4">
          <div className="h-8 w-44 rounded-xs skeleton-shimmer" />
          <div className="h-4 w-28 rounded-xs skeleton-shimmer" />
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="luxury-card p-4 sm:p-5 bg-white border border-[var(--color-border)] rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xs border border-[var(--color-border)] bg-gray-100 skeleton-shimmer shrink-0" />
                  <div className="space-y-2">
                    <div className="h-4 w-40 rounded-xs skeleton-shimmer" />
                    <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
                    <div className="h-4 w-20 rounded-xs skeleton-shimmer" />
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-0 border-gray-100">
                  <div className="h-9 w-24 rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                  <div className="h-5 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-8 w-8 rounded-xs skeleton-shimmer" />
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="luxury-card p-6 bg-white border border-[var(--color-border)] rounded-xs space-y-4 shadow-2xs">
              <div className="h-5 w-32 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
              <div className="space-y-3">
                <div className="flex justify-between">
                  <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
                </div>
                <div className="flex justify-between">
                  <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <div className="h-5 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-5 w-28 rounded-xs skeleton-shimmer" />
                </div>
              </div>

              {/* Checkout & WhatsApp Buttons */}
              <div className="space-y-2 pt-2">
                <div className="h-12 w-full rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
                <div className="h-11 w-full rounded-xs bg-emerald-600/30 skeleton-shimmer" />
              </div>
            </div>

            {/* Guarantee pill */}
            <div className="p-4 bg-white border border-[var(--color-border)] rounded-xs space-y-2">
              <div className="h-4 w-36 rounded-xs skeleton-shimmer" />
              <div className="h-3 w-48 rounded-xs skeleton-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
