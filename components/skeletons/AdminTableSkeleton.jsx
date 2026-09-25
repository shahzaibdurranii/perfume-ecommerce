/**
 * AdminTableSkeleton — Luxury skeleton for admin tables (Products, Orders, Categories, etc.)
 */
export default function AdminTableSkeleton({ title = "Loading...", subtitle = "Fetching records..." }) {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-pulse">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="h-7 w-48 rounded-xs skeleton-shimmer mb-1.5" />
          <div className="h-3.5 w-72 rounded-xs skeleton-shimmer" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-28 rounded-xs skeleton-shimmer" />
          <div className="h-9 w-36 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-xs border border-gray-200 flex flex-col sm:flex-row gap-3 items-center justify-between shadow-2xs">
        <div className="h-9 w-full sm:w-80 rounded-xs skeleton-shimmer" />
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="h-9 w-28 rounded-xs skeleton-shimmer" />
          <div className="h-9 w-28 rounded-xs skeleton-shimmer" />
          <div className="h-9 w-24 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xs border border-gray-200 overflow-hidden shadow-2xs">
        {/* Table Header Row */}
        <div className="bg-gray-50 px-6 py-3.5 border-b border-gray-200 grid grid-cols-6 gap-4 items-center">
          <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer col-span-2" />
          <div className="h-3.5 w-16 rounded-2xs skeleton-shimmer" />
          <div className="h-3.5 w-16 rounded-2xs skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-2xs skeleton-shimmer" />
          <div className="h-3.5 w-12 rounded-2xs skeleton-shimmer justify-self-end" />
        </div>

        {/* Shimmer Rows */}
        <div className="divide-y divide-gray-100">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="px-6 py-3.5 grid grid-cols-6 gap-4 items-center">
              <div className="col-span-2 flex items-center gap-3">
                <div className="h-10 w-10 rounded-xs skeleton-shimmer shrink-0 border border-gray-100" />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="h-3.5 w-3/4 rounded-xs skeleton-shimmer" />
                  <div className="h-2.5 w-1/2 rounded-2xs skeleton-shimmer" />
                </div>
              </div>
              <div>
                <div className="h-4 w-20 rounded-2xs skeleton-shimmer" />
              </div>
              <div>
                <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
              </div>
              <div>
                <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
              </div>
              <div className="flex items-center justify-end gap-2">
                <div className="h-7 w-7 rounded-xs skeleton-shimmer" />
                <div className="h-7 w-7 rounded-xs skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer / Pagination */}
        <div className="px-6 py-3.5 bg-gray-50/60 border-t border-gray-200 flex items-center justify-between">
          <div className="h-3.5 w-32 rounded-xs skeleton-shimmer" />
          <div className="flex items-center gap-1.5">
            <div className="h-7 w-7 rounded-xs skeleton-shimmer" />
            <div className="h-7 w-7 rounded-xs skeleton-shimmer" />
            <div className="h-7 w-7 rounded-xs skeleton-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}
