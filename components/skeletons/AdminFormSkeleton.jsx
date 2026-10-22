/**
 * AdminFormSkeleton — Luxury skeleton for admin creation/edit forms (Products, Blog, Categories)
 */
export default function AdminFormSkeleton() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 animate-pulse">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xs skeleton-shimmer" />
          <div className="space-y-1.5">
            <div className="h-7 w-48 rounded-xs skeleton-shimmer" />
            <div className="h-3.5 w-64 rounded-xs skeleton-shimmer" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-24 rounded-xs skeleton-shimmer" />
          <div className="h-9 w-32 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
        </div>
      </div>

      {/* Form Card 1: Main Info */}
      <div className="bg-white rounded-xs border border-gray-200 p-6 space-y-5 shadow-2xs">
        <div className="h-5 w-40 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <div className="h-3.5 w-28 rounded-2xs skeleton-shimmer" />
            <div className="h-10 w-full rounded-xs border border-gray-200 bg-white skeleton-shimmer" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
            <div className="h-10 w-full rounded-xs border border-gray-200 bg-white skeleton-shimmer" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3.5 w-32 rounded-2xs skeleton-shimmer" />
          <div className="h-28 w-full rounded-xs border border-gray-200 bg-white skeleton-shimmer" />
        </div>
      </div>

      {/* Form Card 2: Media & Options */}
      <div className="bg-white rounded-xs border border-gray-200 p-6 space-y-5 shadow-2xs">
        <div className="h-5 w-36 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
        <div className="h-44 w-full rounded-xs border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-3">
          <div className="h-10 w-10 rounded-full skeleton-shimmer" />
          <div className="h-3.5 w-48 rounded-xs skeleton-shimmer" />
          <div className="h-3 w-32 rounded-xs skeleton-shimmer" />
        </div>
      </div>

      {/* Form Card 3: Pricing / Inventory */}
      <div className="bg-white rounded-xs border border-gray-200 p-6 space-y-5 shadow-2xs">
        <div className="h-5 w-44 rounded-xs skeleton-shimmer border-b border-gray-100 pb-3" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="space-y-2">
            <div className="h-3.5 w-20 rounded-2xs skeleton-shimmer" />
            <div className="h-10 w-full rounded-xs border border-gray-200 bg-white skeleton-shimmer" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-24 rounded-2xs skeleton-shimmer" />
            <div className="h-10 w-full rounded-xs border border-gray-200 bg-white skeleton-shimmer" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-28 rounded-2xs skeleton-shimmer" />
            <div className="h-10 w-full rounded-xs border border-gray-200 bg-white skeleton-shimmer" />
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <div className="h-10 w-28 rounded-xs skeleton-shimmer" />
        <div className="h-10 w-36 rounded-xs bg-[#1A1A1A] skeleton-shimmer-dark" />
      </div>
    </div>
  );
}
