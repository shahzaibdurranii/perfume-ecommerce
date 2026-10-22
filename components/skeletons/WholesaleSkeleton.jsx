/**
 * WholesaleSkeleton — Pixel-perfect luxury skeleton for the Wholesale B2B landing page
 */
export default function WholesaleSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      {/* Hero Header */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center bg-[var(--color-charcoal)]">
        <div className="p-6 max-w-4xl mx-auto space-y-3">
          <div className="h-3.5 w-36 rounded-full bg-white/10 skeleton-shimmer-dark mx-auto" />
          <div className="h-10 md:h-12 w-72 md:w-96 rounded-xs bg-white/20 skeleton-shimmer-dark mx-auto" />
          <div className="luxury-divider opacity-30 !my-4 mx-auto" />
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="max-w-4xl mx-auto px-6 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-32 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-10">
        {/* Intro */}
        <div className="space-y-3">
          <div className="h-7 w-64 rounded-xs skeleton-shimmer" />
          <div className="h-4 w-full rounded-xs skeleton-shimmer" />
          <div className="h-4 w-5/6 rounded-xs skeleton-shimmer" />
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-6 border border-[var(--color-border)] rounded-xs shadow-2xs space-y-2">
              <div className="h-5 w-40 rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-full rounded-xs skeleton-shimmer" />
              <div className="h-3.5 w-3/4 rounded-xs skeleton-shimmer" />
            </div>
          ))}
        </div>

        {/* B2B Catalog CTA */}
        <div className="bg-[var(--color-cream)] p-8 border border-[var(--color-border)] text-center space-y-4">
          <div className="h-6 w-64 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-80 max-w-full rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-11 w-48 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark mx-auto" />
        </div>
      </div>
    </main>
  );
}
