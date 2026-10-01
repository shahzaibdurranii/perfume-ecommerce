import HeroCarousel from "@/components/HeroCarousel";

/**
 * HomeBodySkeleton — Dynamic sections skeleton (Shop by Category, Brands & Products)
 * Does NOT contain any hero skeleton so HeroCarousel loads instantly.
 */
export function HomeBodySkeleton() {
  return (
    <div className="space-y-12 sm:space-y-16 pb-16 bg-[var(--color-ivory)]">
      {/* 1. Shop by Category */}
      <section className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="h-3 w-32 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-7 w-56 rounded-md skeleton-shimmer mx-auto" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 max-w-4xl mx-auto">
          {[1, 2].map((i) => (
            <div key={i} className="flex flex-col items-center space-y-3">
              <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-gray-100 skeleton-shimmer border border-gray-200" />
              <div className="h-4 w-28 rounded-xs skeleton-shimmer" />
              <div className="h-3 w-20 rounded-xs skeleton-shimmer" />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Shop by Brand */}
      <section className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="h-3 w-32 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-7 w-48 rounded-md skeleton-shimmer mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white border border-gray-150 rounded-lg p-5 flex flex-col justify-between space-y-4 shadow-2xs min-h-[250px]"
            >
              <div>
                <div className="h-32 w-full rounded-md bg-gray-50 border border-gray-100 flex items-center justify-center p-4">
                  <div className="w-20 h-20 rounded-full bg-white border border-gray-200 skeleton-shimmer" />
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

      {/* 3. Featured Creations (Product Cards) */}
      <section className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="h-3 w-32 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-7 w-56 rounded-md skeleton-shimmer mx-auto" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex flex-col bg-white border border-gray-150 rounded-lg overflow-hidden h-full shadow-2xs"
            >
              <div className="relative aspect-square w-full bg-gray-100 skeleton-shimmer" />
              <div className="p-4 flex flex-col flex-1 justify-between space-y-2">
                <div className="space-y-1.5">
                  <div className="h-3 w-20 rounded-xs skeleton-shimmer" />
                  <div className="h-4 w-4/5 rounded-xs skeleton-shimmer mt-1" />
                  <div className="flex items-center gap-1 pt-0.5">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <div key={s} className="w-2.5 h-2.5 rounded-2xs bg-amber-200" />
                      ))}
                    </div>
                    <div className="h-2.5 w-6 rounded-xs skeleton-shimmer" />
                  </div>
                </div>
                <div className="pt-2 border-t border-gray-100 space-y-2.5">
                  <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
                  <div className="h-8 w-full rounded-md skeleton-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function HomeSkeleton() {
  return (
    <div>
      <HeroCarousel />
      <HomeBodySkeleton />
    </div>
  );
}
