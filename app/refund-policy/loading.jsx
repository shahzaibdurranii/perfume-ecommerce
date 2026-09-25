export default function RefundPolicyLoading() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      {/* Breadcrumb skeleton */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-32 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Header skeleton */}
        <div className="text-center mb-12 space-y-3">
          <div className="h-5 w-48 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-10 md:h-12 w-64 md:w-96 rounded-xs skeleton-shimmer mx-auto" />
          <div className="h-4 w-72 md:w-96 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-4" />
        </div>

        {/* 3 cards skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white p-5 border border-gray-200 rounded-xs shadow-2xs flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded-xs skeleton-shimmer shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-3.5 w-24 rounded-xs skeleton-shimmer" />
                <div className="h-3 w-full rounded-xs skeleton-shimmer" />
                <div className="h-3 w-3/4 rounded-xs skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic content skeleton */}
        <div className="bg-white p-6 sm:p-10 border border-gray-200 rounded-xs shadow-sm space-y-6">
          <div className="space-y-3">
            <div className="h-4 w-full rounded-xs skeleton-shimmer" />
            <div className="h-4 w-5/6 rounded-xs skeleton-shimmer" />
            <div className="h-4 w-4/6 rounded-xs skeleton-shimmer" />
          </div>

          <div className="pt-4 space-y-3">
            <div className="h-6 w-48 rounded-xs skeleton-shimmer" />
            <div className="h-4 w-full rounded-xs skeleton-shimmer" />
            <div className="h-4 w-3/4 rounded-xs skeleton-shimmer" />
          </div>

          <div className="pt-4 space-y-3">
            <div className="h-6 w-56 rounded-xs skeleton-shimmer" />
            <div className="h-4 w-full rounded-xs skeleton-shimmer" />
            <div className="h-4 w-4/5 rounded-xs skeleton-shimmer" />
          </div>
        </div>

        {/* Concierge support box skeleton */}
        <div className="mt-10 bg-[#161616] p-6 sm:p-8 rounded-xs border border-amber-900/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 w-full md:w-2/3">
            <div className="h-3 w-28 rounded-xs bg-white/10" />
            <div className="h-6 w-3/4 rounded-xs bg-white/15" />
            <div className="h-4 w-full rounded-xs bg-white/10" />
          </div>
          <div className="h-11 w-44 rounded-xs bg-[#25D366]/40 shrink-0" />
        </div>
      </div>
    </main>
  );
}
