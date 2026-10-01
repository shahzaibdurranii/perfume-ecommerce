export default function ProductDetailLoading() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-3 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-20 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-32 rounded-xs skeleton-shimmer" />
        </div>

        {/* 2-Column Product Showcase Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 pt-2">
          {/* Left: Product Gallery Skeleton */}
          <div className="space-y-4">
            <div className="aspect-square w-full max-w-lg mx-auto bg-white border border-gray-150 rounded-lg overflow-hidden skeleton-shimmer" />
            <div className="flex gap-3 justify-center">
              <div className="w-16 h-16 rounded-md bg-white border border-gray-150 skeleton-shimmer" />
              <div className="w-16 h-16 rounded-md bg-white border border-gray-150 skeleton-shimmer" />
              <div className="w-16 h-16 rounded-md bg-white border border-gray-150 skeleton-shimmer" />
            </div>
          </div>

          {/* Right: Product Details Skeleton */}
          <div className="space-y-5 max-w-lg mx-auto lg:mx-0 w-full">
            <div className="h-3.5 w-28 rounded-xs skeleton-shimmer" />
            <div className="h-8 sm:h-10 w-4/5 rounded-xs skeleton-shimmer" />
            <div className="flex items-center gap-2">
              <div className="h-4 w-28 rounded-xs skeleton-shimmer" />
              <div className="h-4 w-16 rounded-xs skeleton-shimmer" />
            </div>
            <div className="h-7 w-36 rounded-xs skeleton-shimmer mt-3" />

            <div className="space-y-2 pt-4 border-t border-gray-150">
              <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
              <div className="flex gap-2">
                <div className="h-9 w-20 rounded-md skeleton-shimmer" />
                <div className="h-9 w-20 rounded-md skeleton-shimmer" />
                <div className="h-9 w-20 rounded-md skeleton-shimmer" />
              </div>
            </div>

            <div className="h-12 w-full rounded-md bg-[#1f3c2a] skeleton-shimmer-dark mt-6" />
            <div className="h-11 w-full rounded-md border border-[#1f3c2a] skeleton-shimmer" />
          </div>
        </div>
      </div>
    </main>
  );
}
