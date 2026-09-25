/**
 * FAQSkeleton — Pixel-perfect luxury skeleton for the FAQ page (/faq)
 */
export default function FAQSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-6">
      {/* Breadcrumb skeleton */}
      <div className="max-w-4xl mx-auto px-6 pt-4 pb-6">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-16 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        {/* Header Banner */}
        <div className="text-center mb-16 space-y-3">
          <div className="h-3.5 w-28 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-9 md:h-12 w-72 md:w-96 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-4" />
          <div className="h-4 w-full max-w-md rounded-xs skeleton-shimmer mx-auto" />
        </div>

        {/* Accordion Items List */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-white border border-[var(--color-border)] p-5 md:p-6 rounded-xs shadow-2xs flex items-center justify-between"
            >
              <div className="h-4.5 w-3/4 max-w-md rounded-xs skeleton-shimmer" />
              <div className="w-5 h-5 rounded-full skeleton-shimmer shrink-0" />
            </div>
          ))}
        </div>

        {/* Bottom Concierge Card */}
        <div className="mt-16 text-center pt-8 border-t border-[var(--color-border)] space-y-3">
          <div className="h-4 w-60 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-44 rounded-xs skeleton-shimmer mx-auto" />
        </div>
      </div>
    </main>
  );
}
