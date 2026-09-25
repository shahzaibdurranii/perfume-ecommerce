export default function TrackOrderLoading() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
        </div>

        {/* Title */}
        <div className="text-center max-w-xl mx-auto space-y-2 pt-2">
          <div className="h-3.5 w-32 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-8 md:h-10 w-64 md:w-80 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-72 max-w-full rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider !my-3 opacity-30" />
        </div>

        {/* Search Card */}
        <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] rounded-xs space-y-4 max-w-xl mx-auto shadow-2xs">
          <div className="space-y-2">
            <div className="h-4 w-36 rounded-xs skeleton-shimmer" />
            <div className="h-11 w-full rounded-xs border border-[var(--color-border)] bg-white skeleton-shimmer" />
          </div>
          <div className="h-11 w-full rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
        </div>
      </div>
    </main>
  );
}
