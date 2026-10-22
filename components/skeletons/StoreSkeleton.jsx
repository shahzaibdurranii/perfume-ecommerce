/**
 * StoreSkeleton — Pixel-perfect luxury skeleton for the Store Visit page (/store)
 */
export default function StoreSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      {/* Hero Header Skeleton */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center bg-[var(--color-charcoal)]">
        <div className="p-6 max-w-4xl mx-auto space-y-3">
          <div className="h-3.5 w-36 rounded-full bg-white/10 skeleton-shimmer-dark mx-auto" />
          <div className="h-10 md:h-12 w-64 md:w-80 rounded-xs bg-white/20 skeleton-shimmer-dark mx-auto" />
          <div className="luxury-divider opacity-30 !my-4 mx-auto" />
        </div>
      </section>

      {/* Breadcrumb Skeleton */}
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Store Details */}
          <div className="space-y-10">
            <div className="space-y-3">
              <div className="h-7 w-64 rounded-xs skeleton-shimmer" />
              <div className="h-4 w-full rounded-xs skeleton-shimmer" />
              <div className="h-4 w-5/6 rounded-xs skeleton-shimmer" />
              <div className="h-4 w-4/6 rounded-xs skeleton-shimmer" />
            </div>

            {/* Location Card */}
            <div className="bg-white p-8 border border-[var(--color-border)] shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2">
                <div className="w-5 h-5 rounded-xs skeleton-shimmer" />
                <div className="h-6 w-28 rounded-xs skeleton-shimmer" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-48 rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-full max-w-sm rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-3/4 max-w-xs rounded-xs skeleton-shimmer" />
              </div>
              <div className="pt-2">
                <div className="h-11 w-full rounded-xs border border-[var(--color-border)] skeleton-shimmer" />
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-xs skeleton-shimmer" />
                <div className="h-6 w-36 rounded-xs skeleton-shimmer" />
              </div>
              <div className="max-w-sm flex justify-between border-b border-[var(--color-border)] pb-2">
                <div className="h-4 w-16 rounded-xs skeleton-shimmer" />
                <div className="h-4 w-32 rounded-xs skeleton-shimmer" />
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Frame */}
          <div className="h-full min-h-[450px] w-full rounded-xs border border-[var(--color-border)] bg-gray-100 skeleton-shimmer relative overflow-hidden" />
        </div>
      </div>
    </main>
  );
}
