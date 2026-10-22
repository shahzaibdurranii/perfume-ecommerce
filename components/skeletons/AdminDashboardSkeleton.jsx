/**
 * AdminDashboardSkeleton — Luxury skeleton for admin dashboard matching app/admin/page.jsx
 */
export default function AdminDashboardSkeleton() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-pulse">
      {/* Greeting & Date */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="h-7 w-60 rounded-xs skeleton-shimmer mb-1.5" />
          <div className="h-3.5 w-48 rounded-xs skeleton-shimmer" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-32 rounded-xs skeleton-shimmer" />
          <div className="h-9 w-32 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
        </div>
      </div>

      {/* 4 Metric / KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-xs border border-gray-200 shadow-2xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
              <div className="h-8 w-8 rounded-xs skeleton-shimmer" />
            </div>
            <div className="h-7 w-32 rounded-xs skeleton-shimmer" />
            <div className="flex items-center gap-2">
              <div className="h-3 w-12 rounded-full skeleton-shimmer" />
              <div className="h-3 w-20 rounded-2xs skeleton-shimmer" />
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Recent Orders & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xs border border-gray-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="h-5 w-36 rounded-xs skeleton-shimmer" />
            <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
          </div>
          <div className="space-y-3 divide-y divide-gray-100">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="pt-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xs skeleton-shimmer shrink-0" />
                  <div className="space-y-1">
                    <div className="h-3.5 w-32 rounded-xs skeleton-shimmer" />
                    <div className="h-2.5 w-24 rounded-2xs skeleton-shimmer" />
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="h-3.5 w-16 rounded-xs skeleton-shimmer ml-auto" />
                  <div className="h-4 w-20 rounded-2xs skeleton-shimmer ml-auto" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Quick Actions / Category breakdown */}
        <div className="bg-white rounded-xs border border-gray-200 p-6 shadow-2xs space-y-4">
          <div className="h-5 w-32 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-3 rounded-xs border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="h-3.5 w-28 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
                </div>
                <div className="h-1.5 w-full rounded-full skeleton-shimmer" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
