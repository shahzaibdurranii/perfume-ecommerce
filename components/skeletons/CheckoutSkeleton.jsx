/**
 * CheckoutSkeleton — Luxury checkout loading skeleton matching app/checkout/CheckoutForm.jsx
 */
export default function CheckoutSkeleton() {
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
        </div>

        {/* Page Title */}
        <div className="space-y-1 border-b border-[var(--color-border)] pb-4">
          <div className="h-8 w-48 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-64 rounded-xs skeleton-shimmer" />
        </div>

        {/* 12-Column Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Forms (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* WhatsApp Fast Checkout Banner */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-xs flex items-center justify-between gap-4">
              <div className="space-y-1 flex-1">
                <div className="h-4 w-48 rounded-xs skeleton-shimmer" />
                <div className="h-3 w-60 rounded-xs skeleton-shimmer" />
              </div>
              <div className="h-9 w-32 rounded-xs bg-emerald-600/30 skeleton-shimmer" />
            </div>

            {/* Step 1: Contact Details */}
            <div className="luxury-card p-6 bg-white border border-[var(--color-border)] rounded-xs space-y-4 shadow-2xs">
              <div className="h-5 w-40 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
                  <div className="h-10 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
                  <div className="h-10 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-3.5 w-28 rounded-2xs skeleton-shimmer" />
                <div className="h-10 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
              </div>
            </div>

            {/* Step 2: Shipping Address */}
            <div className="luxury-card p-6 bg-white border border-[var(--color-border)] rounded-xs space-y-4 shadow-2xs">
              <div className="h-5 w-36 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
                <div className="h-20 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="h-3.5 w-16 rounded-2xs skeleton-shimmer" />
                  <div className="h-10 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-3.5 w-20 rounded-2xs skeleton-shimmer" />
                  <div className="h-10 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="luxury-card p-6 bg-white border border-[var(--color-border)] rounded-xs space-y-4 shadow-2xs">
              <div className="h-5 w-44 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
              <div className="space-y-3">
                <div className="h-14 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
                <div className="h-14 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
              </div>
            </div>
          </div>

          {/* Right Column: Order Review (5 cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="luxury-card p-6 bg-white border border-[var(--color-border)] rounded-xs space-y-5 shadow-2xs">
              <div className="h-5 w-44 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />

              {/* Items List */}
              <div className="divide-y divide-gray-100 space-y-3">
                {[1, 2].map((i) => (
                  <div key={i} className="pt-3 flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xs border border-[var(--color-border)] bg-gray-100 skeleton-shimmer shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3.5 w-32 rounded-xs skeleton-shimmer" />
                      <div className="h-3 w-20 rounded-2xs skeleton-shimmer" />
                    </div>
                    <div className="h-4 w-16 rounded-xs skeleton-shimmer shrink-0" />
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-100 pt-4 space-y-2.5">
                <div className="flex justify-between">
                  <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
                </div>
                <div className="flex justify-between">
                  <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <div className="h-5 w-24 rounded-xs skeleton-shimmer" />
                  <div className="h-5 w-28 rounded-xs skeleton-shimmer" />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="h-12 w-full rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
