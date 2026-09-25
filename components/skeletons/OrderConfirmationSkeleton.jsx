/**
 * OrderConfirmationSkeleton — Pixel-perfect luxury skeleton for the order confirmation & receipt page
 */
export default function OrderConfirmationSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Success Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-emerald-100 skeleton-shimmer mx-auto" />
          <div className="h-4 w-28 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-8 md:h-10 w-72 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-60 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-4 mx-auto" />
        </div>

        {/* Tracking Timeline Bar */}
        <div className="bg-white p-6 rounded-xs border border-[var(--color-border)] shadow-2xs space-y-4">
          <div className="flex justify-between items-center">
            <div className="h-4 w-32 rounded-xs skeleton-shimmer" />
            <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
          </div>
          <div className="h-2 w-full rounded-full bg-gray-100 skeleton-shimmer" />
          <div className="flex justify-between pt-2">
            <div className="h-3 w-16 rounded-xs skeleton-shimmer" />
            <div className="h-3 w-16 rounded-xs skeleton-shimmer" />
            <div className="h-3 w-16 rounded-xs skeleton-shimmer" />
            <div className="h-3 w-16 rounded-xs skeleton-shimmer" />
          </div>
        </div>

        {/* Order Details Card */}
        <div className="bg-white p-6 sm:p-8 rounded-xs border border-[var(--color-border)] shadow-2xs space-y-6">
          <div className="h-5 w-40 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />

          {/* Items */}
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xs bg-gray-100 skeleton-shimmer shrink-0" />
                  <div className="space-y-1.5">
                    <div className="h-4 w-40 rounded-xs skeleton-shimmer" />
                    <div className="h-3 w-20 rounded-xs skeleton-shimmer" />
                  </div>
                </div>
                <div className="h-4 w-16 rounded-xs skeleton-shimmer" />
              </div>
            ))}
          </div>

          {/* Price Totals */}
          <div className="pt-4 space-y-2 border-t border-gray-100">
            <div className="flex justify-between">
              <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
            </div>
            <div className="flex justify-between">
              <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-100">
              <div className="h-5 w-20 rounded-xs skeleton-shimmer" />
              <div className="h-5 w-28 rounded-xs skeleton-shimmer" />
            </div>
          </div>
        </div>

        {/* Payment / Action Box */}
        <div className="bg-[#FAF8F5] p-6 rounded-xs border border-amber-200/60 shadow-2xs space-y-4 text-center">
          <div className="h-5 w-56 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-3.5 w-72 max-w-full rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-11 w-64 rounded-xs bg-[#25D366]/40 skeleton-shimmer mx-auto" />
        </div>
      </div>
    </main>
  );
}
