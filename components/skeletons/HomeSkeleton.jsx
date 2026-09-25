/**
 * HomeSkeleton — Luxury homepage skeleton matching app/page.jsx
 */
export default function HomeSkeleton() {
  return (
    <div className="space-y-12 sm:space-y-16 pb-16 bg-[var(--color-ivory)]">
      {/* 1. Hero Carousel Banner Skeleton — Unified full-bleed luxury banner placeholder */}
      <section className="relative h-[480px] md:h-[600px] w-full bg-[#141414] overflow-hidden skeleton-shimmer-dark flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border border-white/[0.05] bg-white/[0.02] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border border-white/[0.08]" />
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="h-3.5 w-36 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-8 w-64 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider !my-2 opacity-30" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="luxury-card p-4 bg-white border border-[var(--color-border)] flex flex-col items-center text-center space-y-3"
            >
              <div className="w-20 h-20 rounded-full skeleton-shimmer" />
              <div className="h-4 w-20 rounded-xs skeleton-shimmer" />
              <div className="h-3 w-12 rounded-xs skeleton-shimmer" />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Shop by Brand */}
      <section className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="h-3.5 w-28 rounded-full skeleton-shimmer" />
            <div className="h-7 w-48 rounded-xs skeleton-shimmer" />
          </div>
          <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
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
      </section>

      {/* 4. Featured Creations (Product Cards) */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="h-3.5 w-32 rounded-full skeleton-shimmer" />
            <div className="h-8 w-56 rounded-xs skeleton-shimmer" />
          </div>
          <div className="h-4 w-28 rounded-xs skeleton-shimmer" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="luxury-card flex flex-col overflow-hidden bg-white border border-[var(--color-border)] shadow-2xs"
            >
              <div className="relative aspect-square w-full bg-gray-100 skeleton-shimmer" />
              <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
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
      </section>
    </div>
  );
}
