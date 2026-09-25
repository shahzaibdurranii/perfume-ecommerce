/**
 * BrandPageSkeleton — Luxury brand designer showcase skeleton matching app/brands/[designer]/page.jsx
 */
export default function BrandPageSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      {/* Breadcrumb skeleton */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-28 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header Banner */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
          <div className="w-24 h-24 rounded-full border border-gray-200 bg-white p-3 mx-auto flex items-center justify-center skeleton-shimmer" />
          <div className="h-10 md:h-12 w-64 md:w-80 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-3" />
          <div className="h-4 w-3/4 max-w-xl rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-1/2 max-w-md rounded-xs skeleton-shimmer mx-auto" />
          <div className="mt-8 flex justify-center gap-4 pt-2">
            <div className="h-11 w-36 rounded-xs skeleton-shimmer" />
            <div className="h-11 w-32 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="luxury-card flex flex-col overflow-hidden bg-white border border-[var(--color-border)] shadow-2xs"
            >
              <div className="relative aspect-square w-full bg-gray-100 skeleton-shimmer" />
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
    </main>
  );
}
