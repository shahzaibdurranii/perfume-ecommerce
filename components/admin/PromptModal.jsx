"use client";

import { useState, useEffect } from "react";
import { Link2, Image as ImageIcon, X } from "lucide-react";

export default function PromptModal({
  isOpen,
  onClose,
  onSubmit,
  title = "Enter Information",
  label = "URL",
  placeholder = "https://...",
  initialValue = "",
  confirmText = "Submit",
  cancelText = "Cancel",
  iconType = "image", // "image" | "link"
}) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setValue(initialValue);
      setError("");
    }
  }, [isOpen, initialValue]);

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

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) {
      setError("Please enter a valid value.");
      return;
    }
    onSubmit(value.trim());
    onClose();
  }

  const Icon = iconType === "link" ? Link2 : ImageIcon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl border border-gray-200 max-w-md w-full p-6 space-y-4 animate-in zoom-in-95 duration-150 z-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-50 text-[var(--color-gold)] border border-amber-200 flex items-center justify-center shrink-0">
            <Icon size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 font-serif">
              {title}
            </h3>
            <p className="text-[11px] text-gray-500">
              Provide the direct source link below.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              {label} *
            </label>
            <input
              type="text"
              required
              autoFocus
              placeholder={placeholder}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError("");
              }}
              className="w-full px-3.5 py-2 text-xs border border-[var(--color-border)] rounded-xs focus:outline-none focus:border-[var(--color-gold)] bg-gray-50/50 font-mono"
            />
            {error && (
              <span className="text-[11px] text-red-600 block mt-1">
                {error}
              </span>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs text-gray-600 hover:text-gray-900 border border-gray-300 hover:bg-gray-50 rounded-xs transition-colors"
            >
              {cancelText}
            </button>
            <button
              type="submit"
              className="btn-luxury btn-luxury-dark !py-1.5 !px-4 text-xs font-medium"
            >
              {confirmText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
