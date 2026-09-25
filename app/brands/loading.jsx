export default function BrandsLoading() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
        </div>

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2 pt-2">
          <div className="h-3.5 w-36 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-8 md:h-10 w-72 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-80 max-w-full rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider !my-3 opacity-30" />
        </div>

        {/* Brand Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="luxury-card p-5 sm:p-6 bg-white border border-[var(--color-border)] rounded-xs flex flex-col justify-between space-y-4 shadow-2xs min-h-[260px]"
            >
              <div>
                <div className="h-32 sm:h-36 w-full rounded-xs bg-[#FAF8F5] border border-gray-100/80 flex items-center justify-center p-4">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white border border-gray-200/60 skeleton-shimmer" />
                </div>
                <div className="pt-4 space-y-2 flex flex-col items-center">
                  <div className="h-4 w-32 rounded-xs skeleton-shimmer" />
                  <div className="h-3 w-40 rounded-xs skeleton-shimmer" />
                </div>
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="h-3.5 w-20 rounded-full skeleton-shimmer" />
                <div className="h-3.5 w-14 rounded-xs skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
