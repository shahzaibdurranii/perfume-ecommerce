"use client";

import { useState, useEffect } from "react";
import { X, Upload, Loader2, Image as ImageIcon, Trash2, Link as LinkIcon } from "lucide-react";
import Image from "next/image";
import { createHeroSlideAction, updateHeroSlideAction } from "@/app/actions/hero.actions";
import { uploadMediaAction } from "@/app/actions/media.actions";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function HeroSlideModal({ slide, isOpen, onClose, onSuccess }) {
  const isEditing = Boolean(slide);

  const [title, setTitle] = useState(slide?.title || "");
  const [image, setImage] = useState(slide?.image || "");
  const [storagePath, setStoragePath] = useState(slide?.storagePath || "");
  const [ctaLink, setCtaLink] = useState(slide?.ctaLink || "");
  const [isActive, setIsActive] = useState(slide ? Boolean(slide.isActive) : true);
  const [sortOrder, setSortOrder] = useState(slide?.sortOrder ?? 0);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (slide) {
      setTitle(slide.title || "");
      setImage(slide.image || "");
      setStoragePath(slide.storagePath || "");
      setCtaLink(slide.ctaLink || "");
      setIsActive(Boolean(slide.isActive));
      setSortOrder(slide.sortOrder ?? 0);
    } else {
      setTitle("");
      setImage("");
      setStoragePath("");
      setCtaLink("");
      setIsActive(true);
      setSortOrder(0);
    }
    setError("");
  }, [slide, isOpen]);

  // ESC key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen && !loading && !uploading && !mediaModalOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, loading, uploading, mediaModalOpen, onClose]);

  if (!isOpen) return null;

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      setError("Image file exceeds the 25MB limit.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", "product-images");

      const res = await uploadMediaAction(formData);
      if (res.success) {
        setImage(res.url);
        if (res.storagePath) setStoragePath(res.storagePath);
      } else {
        setError(res.error || "Failed to upload image.");
      }
    } catch (err) {
      setError(err.message || "Error uploading image.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!image.trim()) {
      setError("Please provide or upload a banner image.");
      return;
    }

    setLoading(true);
    setError("");

    const payload = {
      title: title.trim() || "Hero Banner",
      image: image.trim(),
      storagePath,
      ctaLink: ctaLink ? ctaLink.trim() : "",
      isActive,
      sortOrder: Number(sortOrder) || 0,
    };

    try {
      let res;
      if (isEditing) {
        res = await updateHeroSlideAction(slide.id, payload);
      } else {
        res = await createHeroSlideAction(payload);
      }

      if (res.success) {
        onSuccess?.();
        onClose();
      } else {
        setError(res.error || "Failed to save slide.");
      }
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] overflow-y-auto modal-backdrop-animate">
      {/* Backdrop click to close */}
      <div
        className="fixed inset-0"
        onClick={() => {
          if (!loading && !uploading && !mediaModalOpen) onClose();
        }}
      />
      <div className="relative w-full max-w-xl bg-white rounded-lg shadow-2xl border border-gray-200 my-8 overflow-hidden z-10 modal-card-animate">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="w-5 h-5 text-[var(--color-gold)]" />
            <h3 className="text-base font-serif font-semibold text-gray-900">
              {isEditing ? "Edit Hero Banner Image" : "Upload New Hero Banner"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
              {error}
            </div>
          )}

          {/* Main Banner Image */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
                Hero Banner Image *
              </label>
              <span className="text-[11px] text-gray-400">
                Recommended: 16:5 ratio (e.g. 3168x1344 or 1920x600)
              </span>
            </div>

            {image ? (
              <div className="relative aspect-[16/5] w-full border border-gray-200 rounded-sm overflow-hidden bg-gray-900 group mb-2 shadow-xs">
                <Image
                  src={image}
                  alt={title || "Slide preview"}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-102 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
                  <span className="text-white text-xs font-medium truncate">
                    {title || "Active Banner Preview"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setImage("");
                    setStoragePath("");
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-md"
                  title="Remove image"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-sm p-6 text-center hover:border-[var(--color-gold)] transition-colors mb-2 space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMediaModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-gold)] text-black text-xs font-semibold rounded-xs hover:bg-[var(--color-gold-light)] transition-colors shadow-xs"
                  >
                    <ImageIcon size={14} />
                    <span>Choose from Media Library</span>
                  </button>
                </div>
                <div className="text-[11px] text-gray-400">or upload directly from your computer:</div>
                <input
                  type="file"
                  id="hero-img-upload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label
                  htmlFor="hero-img-upload"
                  className="cursor-pointer flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900"
                >
                  {uploading ? (
                    <Loader2 size={22} className="animate-spin text-[var(--color-gold)]" />
                  ) : (
                    <Upload size={22} className="text-gray-400" />
                  )}
                  <span className="text-xs font-medium">
                    {uploading ? "Uploading image..." : "Click to select banner image"}
                  </span>
                  <span className="text-[10px] text-gray-400">JPG, PNG, WEBP up to 25MB</span>
                </label>
              </div>
            )}

            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Or paste external image URL (https://...)"
              className="w-full px-3 py-1.5 border border-gray-300 rounded-sm text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          {/* Banner Label & Click Link */}
          <div className="space-y-3 pt-2 border-t border-gray-150">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Banner Name / Alt Text (Optional)
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 300+ Premium Perfume Oils Available"
                className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
              <p className="text-[11px] text-gray-400 mt-0.5">
                Used as image alt text for SEO &amp; Google Image search.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <LinkIcon size={12} className="text-gray-500" />
                <span>Click Destination Link (Optional)</span>
              </label>
              <input
                type="text"
                value={ctaLink}
                onChange={(e) => setCtaLink(e.target.value)}
                placeholder="e.g. /products or /store (Leave blank for non-clickable)"
                className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none"
              />
              <p className="text-[11px] text-gray-400 mt-0.5">
                When a customer clicks the banner on the homepage, where should it take them?
              </p>
            </div>
          </div>

          {/* Sort Order & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-2 border-t border-gray-150">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Display Order (Lowest first)
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-4 sm:pt-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                <span className="ml-2.5 text-xs font-medium text-gray-700">
                  {isActive ? "Live on Storefront" : "Draft / Hidden"}
                </span>
              </label>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-150">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-gray-600 hover:text-gray-900 border border-gray-200 rounded-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#1f3c2a] hover:bg-[#162c1f] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors shadow-xs disabled:opacity-50"
            >
              {loading && <Loader2 size={13} className="animate-spin" />}
              <span>{isEditing ? "Update Banner" : "Save Banner"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Media Library Selector */}
      {mediaModalOpen && (
        <MediaLibraryModal
          isOpen={mediaModalOpen}
          onClose={() => setMediaModalOpen(false)}
          onSelect={(media) => {
            setImage(media.url);
            if (media.storagePath) setStoragePath(media.storagePath);
            setMediaModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
