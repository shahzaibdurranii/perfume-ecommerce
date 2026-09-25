/**
 * ContactSkeleton — Pixel-perfect luxury skeleton for the Contact Us page (/contact)
 */
export default function ContactSkeleton() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-6">
      {/* Breadcrumb skeleton */}
      <div className="max-w-7xl mx-auto px-6 pt-4 pb-6">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-12 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-3 rounded-xs skeleton-shimmer" />
          <div className="h-3.5 w-20 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        {/* Header Banner */}
        <div className="text-center mb-16 space-y-3">
          <div className="h-3.5 w-28 rounded-full skeleton-shimmer mx-auto" />
          <div className="h-9 md:h-12 w-56 md:w-72 rounded-xs skeleton-shimmer mx-auto" />
          <div className="luxury-divider opacity-30 !my-4" />
          <div className="h-4 w-full max-w-xl rounded-xs skeleton-shimmer mx-auto" />
        </div>

        {/* 2-Column Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left Column: Contact Methods */}
          <div className="space-y-8">
            <div className="h-7 w-48 rounded-xs skeleton-shimmer border-b border-[var(--color-border)] pb-3" />

            {/* Visit Store Item */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xs bg-[#FAF8F5] border border-gray-200/80 skeleton-shimmer shrink-0" />
              <div className="space-y-2 flex-1 pt-1">
                <div className="h-4 w-32 rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-full max-w-sm rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-3/4 max-w-xs rounded-xs skeleton-shimmer" />
              </div>
            </div>

            {/* WhatsApp Item */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xs bg-[#FAF8F5] border border-gray-200/80 skeleton-shimmer shrink-0" />
              <div className="space-y-2 flex-1 pt-1">
                <div className="h-4 w-44 rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-64 rounded-xs skeleton-shimmer" />
                <div className="h-4 w-36 rounded-xs skeleton-shimmer" />
              </div>
            </div>

            {/* Call Us Item */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xs bg-[#FAF8F5] border border-gray-200/80 skeleton-shimmer shrink-0" />
              <div className="space-y-2 flex-1 pt-1">
                <div className="h-4 w-24 rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-36 rounded-xs skeleton-shimmer" />
              </div>
            </div>

            {/* Email Item */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xs bg-[#FAF8F5] border border-gray-200/80 skeleton-shimmer shrink-0" />
              <div className="space-y-2 flex-1 pt-1">
                <div className="h-4 w-20 rounded-xs skeleton-shimmer" />
                <div className="h-3.5 w-48 rounded-xs skeleton-shimmer" />
              </div>
            </div>
          </div>

          {/* Right Column: Store Hours Card */}
          <div className="bg-white p-8 border border-[var(--color-border)] shadow-sm space-y-6">
            <div className="h-7 w-36 rounded-xs skeleton-shimmer border-b border-[var(--color-border)] pb-3" />

            <div className="flex justify-between items-center py-2">
              <div className="h-4 w-16 rounded-xs skeleton-shimmer" />
              <div className="h-4 w-36 rounded-xs skeleton-shimmer" />
            </div>

            <div className="pt-6 border-t border-[var(--color-border)] space-y-4">
              <div className="h-3.5 w-64 rounded-xs skeleton-shimmer" />
              <div className="h-12 w-full rounded-xs bg-[#25D366]/40 skeleton-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
