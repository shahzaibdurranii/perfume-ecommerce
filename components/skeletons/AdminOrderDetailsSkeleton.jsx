/**
 * AdminOrderDetailsSkeleton — Luxury skeleton for admin single order view (/admin/orders/[id])
 */
export default function AdminOrderDetailsSkeleton() {
  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-pulse">
      {/* Header with Back, Order #, and Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xs skeleton-shimmer" />
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-48 rounded-xs skeleton-shimmer" />
              <div className="h-5 w-20 rounded-full skeleton-shimmer" />
            </div>
            <div className="h-3.5 w-40 rounded-xs skeleton-shimmer" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-28 rounded-xs skeleton-shimmer" />
          <div className="h-9 w-32 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Order Items & Financials */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items Card */}
          <div className="bg-white rounded-xs border border-gray-200 p-6 shadow-2xs space-y-4">
            <div className="h-5 w-32 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
            <div className="divide-y divide-gray-100 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="pt-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-14 rounded-xs border border-gray-100 bg-gray-50 skeleton-shimmer shrink-0" />
                    <div className="space-y-1.5">
                      <div className="h-3.5 w-44 rounded-xs skeleton-shimmer" />
                      <div className="h-3 w-28 rounded-2xs skeleton-shimmer" />
                      <div className="h-3 w-20 rounded-2xs skeleton-shimmer" />
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="h-3.5 w-20 rounded-xs skeleton-shimmer ml-auto" />
                    <div className="h-3 w-12 rounded-2xs skeleton-shimmer ml-auto" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Summary */}
          <div className="bg-white rounded-xs border border-gray-200 p-6 shadow-2xs space-y-3">
            <div className="flex justify-between py-1">
              <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
            </div>
            <div className="flex justify-between py-1">
              <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between">
              <div className="h-5 w-20 rounded-xs skeleton-shimmer" />
              <div className="h-5 w-32 rounded-xs skeleton-shimmer" />
            </div>
          </div>
        </div>

        {/* Right 1 Col: Customer & Shipping */}
        <div className="space-y-6">
          <div className="bg-white rounded-xs border border-gray-200 p-6 shadow-2xs space-y-4">
            <div className="h-5 w-36 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
            <div className="space-y-2">
              <div className="h-3.5 w-32 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-44 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-36 rounded-xs skeleton-shimmer" />
            </div>
          </div>

          <div className="bg-white rounded-xs border border-gray-200 p-6 shadow-2xs space-y-4">
            <div className="h-5 w-32 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-3/4 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-1/2 rounded-xs skeleton-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
