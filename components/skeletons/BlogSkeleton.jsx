/**
 * BlogSkeleton — Luxury skeleton for blog catalog matching app/blog/page.jsx
 */
export default function BlogSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      {/* Breadcrumb skeleton */}
      <div className="max-w-5xl mx-auto px-6 pt-6">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="h-3.5 w-44 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-10 md:h-12 w-64 md:w-80 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-4" />
        </div>

        {/* Section 1 */}
        <div className="space-y-6">
          <div className="h-7 w-48 rounded-xs skeleton-shimmer border-b border-[var(--color-border)] pb-3" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white border border-[var(--color-border)] p-6 flex flex-col justify-between space-y-4 shadow-2xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-20 rounded-2xs skeleton-shimmer" />
                    <div className="h-3 w-14 rounded-2xs skeleton-shimmer" />
                  </div>
                  <div className="h-5 w-4/5 rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-full rounded-xs skeleton-shimmer" />
                  <div className="h-3.5 w-2/3 rounded-xs skeleton-shimmer" />
                </div>
                <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer pt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
