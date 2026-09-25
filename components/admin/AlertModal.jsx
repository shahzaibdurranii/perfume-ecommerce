"use client";

import { useEffect } from "react";
import { AlertTriangle, AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export default function AlertModal({
  isOpen,
  onClose,
  title = "Notification",
  message = "",
  type = "error", // "error" | "warning" | "success" | "info"
  buttonText = "Understood",
}) {
  // ESC key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const typeConfig = {
    error: {
      bg: "bg-red-50 text-red-600 border border-red-200",
      btn: "bg-[var(--color-charcoal)] hover:bg-black text-white",
      icon: AlertCircle,
      defaultTitle: "Action Failed",
    },
    warning: {
      bg: "bg-amber-50 text-amber-600 border border-amber-200",
      btn: "bg-[var(--color-charcoal)] hover:bg-black text-white",
      icon: AlertTriangle,
      defaultTitle: "Attention Required",
    },
    success: {
      bg: "bg-emerald-50 text-emerald-600 border border-emerald-200",
      btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
      icon: CheckCircle2,
      defaultTitle: "Success",
    },
    info: {
      bg: "bg-blue-50 text-blue-600 border border-blue-200",
      btn: "bg-[var(--color-charcoal)] hover:bg-black text-white",
      icon: Info,
      defaultTitle: "Information",
    },
  }[type] || {
    bg: "bg-red-50 text-red-600 border border-red-200",
    btn: "bg-[var(--color-charcoal)] hover:bg-black text-white",
    icon: AlertCircle,
    defaultTitle: "Action Failed",
  };

  const Icon = typeConfig.icon;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150">
      {/* Backdrop Click Dismiss */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative bg-white rounded-xl shadow-2xl border border-gray-200 max-w-sm w-full p-6 space-y-4 animate-in zoom-in-95 duration-150 z-10 text-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${typeConfig.bg}`}>
          <Icon size={24} />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base font-semibold text-gray-900 font-serif">
            {title || typeConfig.defaultTitle}
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto">
            {message}
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className={`w-full py-2.5 px-4 text-xs font-medium tracking-wide rounded-xs transition-colors shadow-xs ${typeConfig.btn}`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
