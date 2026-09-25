"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyBadge({ text, label = "value" }) {
  const [copied, setCopied] = useState(false);

  function handleCopy(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!text) return;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-xs transition-all border cursor-pointer select-none ${
        copied
          ? "bg-emerald-50 border-emerald-300 text-emerald-700 shadow-2xs"
          : "bg-white border-gray-200 hover:border-[var(--color-gold)] text-gray-600 hover:text-[var(--color-gold)] hover:bg-gray-50"
      }`}
      title={`Copy ${label}`}
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
          <span className="font-semibold">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3 shrink-0" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
