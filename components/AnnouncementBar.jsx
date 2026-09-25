"use client";

import Link from "next/link";

export default function AnnouncementBar({ initialSettings = null, loading = false }) {
  const settings = initialSettings;

  // 1. If settings are known and banner is disabled or has no text, NEVER render anything (no skeleton, no bar)
  if (settings && (!settings.announcementEnabled || !settings.announcementText)) {
    return null;
  }

  // 2. Only show luxury shimmer skeleton if loading and settings are not yet available
  if (loading && !settings) {
    return (
      <div
        aria-hidden="true"
        className="bg-[#141414] border-b border-[var(--color-gold)]/20 min-h-[36px] sm:min-h-[38px] flex items-center justify-center py-1.5 sm:py-2 px-3 sm:px-6 relative z-50 overflow-hidden select-none"
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-center gap-2 sm:gap-3">
          <div className="h-3.5 w-52 sm:w-80 md:w-96 max-w-[65vw] rounded-full skeleton-shimmer-charcoal" />
          <div className="h-3.5 w-14 sm:w-20 rounded-full skeleton-shimmer-charcoal shrink-0" />
        </div>
      </div>
    );
  }

  // 3. Fallback: if disabled or has no text, return null
  if (!settings?.announcementEnabled || !settings?.announcementText) {
    return null;
  }

  return (
    <div className="bg-[#141414] text-white/90 border-b border-[var(--color-gold)]/25 min-h-[36px] sm:min-h-[38px] flex items-center justify-center py-1.5 sm:py-2 px-3 sm:px-6 relative z-50">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-center text-center">
        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap text-xs tracking-normal sm:tracking-wide leading-snug sm:leading-normal">
          <span className="font-light text-gray-200">
            {settings.announcementText}
          </span>
          {settings.announcementLink && (
            <Link
              href={settings.announcementLink}
              className="inline-flex items-center gap-1 text-[var(--color-gold)] hover:text-white font-semibold uppercase tracking-wider text-xs ml-1 transition-colors underline sm:no-underline sm:hover:underline shrink-0"
            >
              <span>{settings.announcementLinkText || "Shop Now"}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
