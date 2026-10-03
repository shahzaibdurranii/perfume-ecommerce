"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Upload,
  CheckCircle2,
  X,
  Loader2,
  AlertCircle,
  Trash2,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import CopyBadge from "@/components/CopyBadge";
import { uploadPaymentProofAction } from "@/app/actions/media.actions";

export default function PaymentProofModal({
  isOpen,
  onClose,
  total,
  settings,
  customerData,
  onConfirmOrder,
  isSubmitting,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const paymentWhatsapp =
    settings?.paymentWhatsappNumber || settings?.whatsappNumber || "923322510815";

  // Prevent background scrolling without layout shift
  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;

      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [isOpen]);

  // Reset state on open/close
  useEffect(() => {
    if (!isOpen) {
      setSelectedFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setUploadError("");
      setIsUploading(false);
    }
  }, [isOpen]);

  // ESC key listener
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen && !isSubmitting && !isUploading) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, isUploading, onClose]);

  if (!isOpen) return null;

  function handleFileSelect(file) {
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setUploadError("Invalid image format. Please upload JPG, PNG, or WEBP.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setUploadError("Screenshot exceeds 15MB. Please choose a smaller image.");
      return;
    }

    setUploadError("");
    setSelectedFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function handleFileInputChange(e) {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleRemoveFile() {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setUploadError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleConfirmAndSubmit() {
    if (!selectedFile) {
      setUploadError("Please upload your transfer screenshot or receipt before confirming.");
      return;
    }

    setUploadError("");
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const uploadRes = await uploadPaymentProofAction(formData);

      if (!uploadRes.success || !uploadRes.url) {
        throw new Error(uploadRes.error || "Failed to upload screenshot. Please try again.");
      }

      await onConfirmOrder(uploadRes.url);
    } catch (err) {
      setUploadError(err.message || "Failed to complete payment verification. Please try again.");
      setIsUploading(false);
    }
  }

  const isBusy = isSubmitting || isUploading;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-[2px] modal-backdrop-animate select-none">
      {/* Backdrop Dismiss Overlay */}
      <div
        className="fixed inset-0 -z-10"
        onClick={() => {
          if (!isBusy) onClose();
        }}
      />

      {/* Modal Dialog Card (Minimalist Luxury 2-Column Grid) */}
      <div className="relative bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-lg md:max-w-4xl overflow-hidden modal-card-animate flex flex-col max-h-[92vh] select-text">
        {/* Clean Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-sm sm:text-base font-semibold text-gray-900 tracking-tight">
              Bank Transfer Details
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Transfer to our bank account and upload your payment proof to confirm
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isBusy}
            aria-label="Close modal"
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-md hover:bg-gray-100 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body: 2-Column Grid (No scrollbar on desktop, breathable layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-gray-100 flex-1 overflow-y-auto no-scrollbar">
          {/* ======================================================== */}
          {/* LEFT COLUMN: Bank Details & Amount                       */}
          {/* ======================================================== */}
          <div className="md:col-span-6 p-6 space-y-5 bg-gray-50/40 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Amount Summary */}
              <div className="flex items-baseline justify-between pb-3 border-b border-gray-200">
                <div>
                  <span className="text-xs text-gray-500 block">Total Amount Due</span>
                  <span className="text-2xl font-bold font-mono text-[#1f3c2a]">
                    PKR {Number(total).toLocaleString()}
                  </span>
                </div>
                {customerData?.customerName && (
                  <span className="text-xs text-gray-500 truncate max-w-[150px]">
                    For {customerData.customerName}
                  </span>
                )}
              </div>

              {/* Clean Key-Value Bank Account Rows */}
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span className="text-gray-500">Bank Name</span>
                  <span className="font-semibold text-gray-900">
                    {settings?.bankName || "Meezan Bank"}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span className="text-gray-500">Account Title</span>
                  <span className="font-semibold text-gray-900 text-right truncate max-w-[200px]">
                    {settings?.accountTitle || "Premium Perfume Store"}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span className="text-gray-500">Account Number</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-gray-900 text-xs sm:text-[13px]">
                      {settings?.accountNumber || "01020304050607"}
                    </span>
                    <CopyBadge
                      text={settings?.accountNumber || "01020304050607"}
                      label="Account Number"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-gray-100">
                  <span className="text-gray-500">IBAN</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-gray-900 text-[11px] sm:text-xs">
                      {settings?.iban || "PK00MEZN0000000102030405"}
                    </span>
                    <CopyBadge
                      text={settings?.iban || "PK00MEZN0000000102030405"}
                      label="IBAN"
                    />
                  </div>
                </div>

                {settings?.bankInstructions && (
                  <p className="text-[11px] text-gray-500 pt-1 italic leading-relaxed">
                    {settings.bankInstructions}
                  </p>
                )}
              </div>
            </div>

            {/* Subtle WhatsApp helper */}
            <div className="pt-3 border-t border-gray-200">
              <a
                href={`https://wa.me/${paymentWhatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Hello! I am making a bank transfer of PKR ${Number(total).toLocaleString()} for order under "${customerData?.customerName || "Customer"}". Here is my receipt screenshot:`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gray-600 hover:text-emerald-800 transition-colors"
              >
                <WhatsAppIcon size={13} className="text-emerald-600" />
                <span>Need help? Send proof via WhatsApp instead</span>
              </a>
            </div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: Screenshot Upload & Action                 */}
          {/* ======================================================== */}
          <div className="md:col-span-6 p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <label className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                  Payment Screenshot *
                </label>
                <span className="text-[11px] text-gray-400">JPG, PNG, WEBP</span>
              </div>

              {uploadError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md flex items-start gap-2">
                  <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  <span>{uploadError}</span>
                </div>
              )}

              {!selectedFile ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-150 flex flex-col items-center justify-center min-h-[160px] ${
                    isDragging
                      ? "border-[#1f3c2a] bg-emerald-50/40"
                      : "border-gray-200 hover:border-gray-400 bg-gray-50/30 hover:bg-gray-50/70"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/jpg"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />

                  <Upload size={22} className="text-gray-400 mb-2" />

                  <p className="text-xs font-medium text-gray-800">
                    Upload transfer receipt or screenshot
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    Drag &amp; drop or click to browse
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-900 truncate">
                          {selectedFile.name}
                        </p>
                        <p className="text-[10px] text-gray-400 font-mono">
                          {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      disabled={isBusy}
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded transition-colors cursor-pointer"
                      title="Remove Screenshot"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Thumbnail Preview */}
                  {previewUrl && (
                    <div className="relative w-full h-36 rounded overflow-hidden bg-white border border-gray-200">
                      <Image
                        src={previewUrl}
                        alt="Payment Screenshot Preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Clean Action Buttons */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleConfirmAndSubmit}
                disabled={isBusy || !selectedFile}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1f3c2a] hover:bg-[#162c1f] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {isBusy ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>{isUploading ? "Uploading Proof..." : "Placing Order..."}</span>
                  </>
                ) : (
                  <span>Confirm Payment &amp; Place Order</span>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                disabled={isBusy}
                className="w-full py-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors disabled:opacity-50 text-center cursor-pointer"
              >
                Cancel &amp; Edit Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
