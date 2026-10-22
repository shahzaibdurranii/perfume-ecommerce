export default function CheckoutLoading() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Breadcrumb Skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3 w-12 bg-gray-200 rounded animate-pulse" />
          <span className="text-gray-300 text-xs">/</span>
          <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
          <span className="text-gray-300 text-xs">/</span>
          <div className="h-3 w-16 bg-gray-200 rounded animate-pulse" />
        </div>

        {/* Page Title Skeleton */}
        <div className="border-b border-[var(--color-border)] pb-4 space-y-2">
          <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
          <div className="h-3 w-40 bg-gray-200 rounded animate-pulse" />
        </div>

        {/* Two-Column Checkout Layout Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Skeleton (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-5">
              <div className="h-5 w-44 bg-gray-200 rounded animate-pulse" />

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                  <div className="h-10 w-full bg-gray-100 rounded border border-gray-200" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
                    <div className="h-10 w-full bg-gray-100 rounded border border-gray-200" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
                    <div className="h-10 w-full bg-gray-100 rounded border border-gray-200" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="h-3 w-28 bg-gray-200 rounded animate-pulse" />
                  <div className="h-10 w-full bg-gray-100 rounded border border-gray-200" />
                </div>
              </div>
            </div>

            {/* Payment Method Selector Skeleton */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-4">
              <div className="h-5 w-36 bg-gray-200 rounded animate-pulse" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 bg-gray-100 rounded border border-gray-200" />
                <div className="h-16 bg-gray-100 rounded border border-gray-200" />
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary Skeleton (5 Cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-gray-200 space-y-5">
            <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />

            {/* Item Placeholder */}
            <div className="flex gap-3 py-3 border-b border-gray-100">
              <div className="w-16 h-16 bg-gray-200 rounded shrink-0 animate-pulse" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-3.5 w-3/4 bg-gray-200 rounded animate-pulse" />
                <div className="h-3 w-1/3 bg-gray-100 rounded" />
              </div>
            </div>

            {/* Totals Placeholder */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between">
                <div className="h-3 w-16 bg-gray-100 rounded" />
                <div className="h-3 w-20 bg-gray-100 rounded" />
              </div>
              <div className="flex justify-between">
                <div className="h-3 w-20 bg-gray-100 rounded" />
                <div className="h-3 w-14 bg-gray-100 rounded" />
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200">
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-28 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>

            {/* Button Placeholder */}
            <div className="h-12 w-full bg-[#1f3c2a]/20 rounded-md animate-pulse mt-4" />
          </div>
        </div>
      </div>
    </main>
  );
}
