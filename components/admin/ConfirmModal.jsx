"use client";

import { useEffect } from "react";
import { AlertTriangle, Trash2, Info, CheckCircle2, Loader2, X } from "lucide-react";

export default function ConfirmModal({
  isOpen,
  onClose,
  onCancel,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Delete",
  cancelText = "Cancel",
  variant = "danger",
  isDestructive = false,
  loading = false,
  isLoading = false,
  children = null,
}) {
  const handleClose = () => {
    if (typeof onClose === "function") onClose();
    else if (typeof onCancel === "function") onCancel();
  };

  const isBusy = Boolean(loading || isLoading);
  const activeVariant = isDestructive ? "danger" : variant;

  // ESC key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen && !isBusy) {
        handleClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isBusy, onClose, onCancel]);

  if (!isOpen) return null;

  const iconConfig = {
    danger: {
      bg: "bg-red-50 text-red-600 border border-red-200",
      btn: "!bg-red-600 hover:!bg-red-700 !border-red-600 text-white",
      icon: Trash2,
    },
    warning: {
      bg: "bg-amber-50 text-amber-600 border border-amber-200",
      btn: "!bg-amber-600 hover:!bg-amber-700 !border-amber-600 text-white",
      icon: AlertTriangle,
    },
    info: {
      bg: "bg-blue-50 text-blue-600 border border-blue-200",
      btn: "!bg-blue-600 hover:!bg-blue-700 !border-blue-600 text-white",
      icon: Info,
    },
    success: {
      bg: "bg-emerald-50 text-emerald-600 border border-emerald-200",
      btn: "!bg-emerald-600 hover:!bg-emerald-700 !border-emerald-600 text-white",
      icon: CheckCircle2,
    },
  }[activeVariant] || {
    bg: "bg-red-50 text-red-600 border border-red-200",
    btn: "!bg-red-600 hover:!bg-red-700 !border-red-600 text-white",
    icon: Trash2,
  };

  const Icon = iconConfig.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] modal-backdrop-animate">
      {/* Backdrop Click Dismiss */}
      <div
        className="fixed inset-0"
        onClick={() => {
          if (!isBusy) handleClose();
        }}
      />

      {/* Modal Box */}
      <div className="relative bg-white rounded-xl shadow-2xl border border-gray-200 max-w-md w-full p-6 space-y-5 modal-card-animate z-10">
        <button
          type="button"
          onClick={() => {
            if (!isBusy) handleClose();
          }}
          disabled={isBusy}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="flex items-start gap-4">
          <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${iconConfig.bg}`}>
            <Icon size={20} />
          </div>

          <div className="flex-1 min-w-0 pt-0.5">
            <h3 className="text-base font-semibold text-gray-900 font-serif">
              {title}
            </h3>
            <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
              {message}
            </p>
            {children && <div className="mt-3">{children}</div>}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <button
            type="button"
            disabled={isBusy}
            onClick={handleClose}
            className="px-4 py-2 text-xs font-medium text-gray-700 hover:text-gray-900 border border-gray-300 hover:bg-gray-50 rounded-xs transition-colors disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            disabled={isBusy}
            onClick={onConfirm}
            className={`btn-luxury !py-2 !px-4 text-xs font-medium tracking-wide flex items-center justify-center gap-2 rounded-xs shadow-xs disabled:opacity-60 ${iconConfig.btn}`}
          >
            {isBusy ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>{confirmText}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
