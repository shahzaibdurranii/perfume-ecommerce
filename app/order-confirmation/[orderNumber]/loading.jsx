import { Loader2 } from "lucide-react";

export default function OrderConfirmationLoading() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
        {/* Success Card Skeleton */}
        <div className="luxury-card p-8 md:p-10 text-center bg-white space-y-4 border border-[var(--color-border)] shadow-xs">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
            <Loader2 size={32} className="animate-spin text-emerald-600" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-[var(--color-gold)] uppercase tracking-[0.25em] block">
              Confirming Your Order
            </span>
            <h1 className="text-2xl md:text-3xl font-serif font-light text-[var(--color-text)]">
              Finalizing Your Order Details...
            </h1>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Please wait a moment while we load your order confirmation.
            </p>
          </div>

          <div className="h-9 w-48 bg-gray-100 rounded-xs mx-auto" />
          <div className="h-10 w-44 bg-gray-100 rounded-xs mx-auto mt-2" />
        </div>

        {/* 2-Column Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3">
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
            <div className="space-y-2">
              <div className="h-3 bg-gray-100 rounded w-3/4" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          </div>
          <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3">
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
            <div className="space-y-2">
              <div className="h-3 bg-gray-100 rounded w-full" />
              <div className="h-3 bg-gray-100 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-full pt-1" />
            </div>
          </div>
        </div>

        {/* Items Skeleton */}
        <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4" />
          <div className="space-y-3">
            <div className="flex items-center gap-4 py-2">
              <div className="w-14 h-14 bg-gray-100 rounded-xs shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-100 rounded w-1/2" />
                <div className="h-3 bg-gray-100 rounded w-1/4" />
              </div>
              <div className="w-16 h-4 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
