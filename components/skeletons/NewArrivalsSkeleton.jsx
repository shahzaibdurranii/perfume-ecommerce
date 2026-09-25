/**
 * NewArrivalsSkeleton — Dedicated luxury skeleton matching app/new-arrivals/NewArrivalsClient.jsx
 */
export default function NewArrivalsSkeleton() {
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
          <div className="h-3.5 w-48 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-9 w-64 md:w-80 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-72 max-w-full rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider !my-3 opacity-30" />
        </div>

        {/* Quick Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-8 w-28 rounded-full border border-[var(--color-border)] bg-white skeleton-shimmer shrink-0"
            />
          ))}
        </div>

        {/* Toolbar & Filter Bar */}
        <div className="luxury-card p-3.5 sm:p-4 bg-white border border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
          <div className="h-9 w-full sm:w-80 rounded-xs skeleton-shimmer" />
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <div className="h-9 w-32 rounded-xs skeleton-shimmer" />
            <div className="h-9 w-32 rounded-xs skeleton-shimmer" />
            <div className="h-9 w-36 rounded-xs skeleton-shimmer" />
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="luxury-card flex flex-col overflow-hidden bg-white border border-[var(--color-border)] shadow-2xs"
            >
              <div className="relative aspect-square w-full bg-gray-100 skeleton-shimmer">
                <div className="absolute top-2.5 right-2.5 h-4 w-10 rounded-2xs bg-gray-200/80" />
              </div>
              <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between space-y-2.5">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    <div className="h-3.5 w-14 rounded-2xs skeleton-shimmer" />
                    <div className="h-3 w-16 rounded-2xs skeleton-shimmer" />
                  </div>
                  <div className="h-4 w-4/5 rounded-xs skeleton-shimmer" />
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <div key={s} className="w-2.5 h-2.5 rounded-2xs bg-amber-200" />
                      ))}
                    </div>
                    <div className="h-3 w-5 rounded-2xs skeleton-shimmer" />
                  </div>
                </div>
                <div className="pt-2.5 border-t border-[var(--color-border-light)] flex items-baseline justify-between">
                  <div className="h-4 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-16 rounded-2xs skeleton-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
