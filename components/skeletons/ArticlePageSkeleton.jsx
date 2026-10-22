/**
 * ArticlePageSkeleton — Elegant editorial skeleton for content & policy pages
 * (/delivery-information, /about, /authenticity-guarantee)
 */
export default function ArticlePageSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-6">
      {/* Breadcrumb skeleton */}
      <div className="max-w-4xl mx-auto px-6 pt-4 pb-6">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-28 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        {/* Header Banner */}
        <div className="text-center mb-16 space-y-3">
          <div className="h-9 md:h-12 w-64 md:w-96 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-4" />
        </div>

        {/* Highlight Card */}
        <div className="bg-white p-8 border border-[var(--color-border)] shadow-sm mb-10 space-y-4">
          <div className="h-6 w-48 rounded-xs skeleton-shimmer" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded-xs skeleton-shimmer" />
            <div className="h-4 w-5/6 rounded-xs skeleton-shimmer" />
          </div>
          <div className="pt-2 space-y-2 pl-4">
            <div className="h-3.5 w-60 rounded-xs skeleton-shimmer" />
            <div className="h-3.5 w-72 rounded-xs skeleton-shimmer" />
            <div className="h-3.5 w-52 rounded-xs skeleton-shimmer" />
          </div>
        </div>

        {/* Content Paragraphs */}
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="h-6 w-40 rounded-xs skeleton-shimmer" />
            <div className="h-4 w-full rounded-xs skeleton-shimmer" />
            <div className="h-4 w-4/5 rounded-xs skeleton-shimmer" />
          </div>

          <div className="space-y-3">
            <div className="h-6 w-44 rounded-xs skeleton-shimmer" />
            <div className="h-4 w-full rounded-xs skeleton-shimmer" />
            <div className="h-4 w-3/4 rounded-xs skeleton-shimmer" />
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-[var(--color-cream)] p-8 mt-12 border border-[var(--color-border)] text-center space-y-4">
          <div className="h-6 w-60 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-80 max-w-full rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-11 w-48 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark mx-auto" />
        </div>
      </div>
    </main>
  );
}
