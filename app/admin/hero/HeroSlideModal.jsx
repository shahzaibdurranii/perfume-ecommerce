"use client";

import { useState, useEffect } from "react";
import { X, Upload, Loader2, Image as ImageIcon, Trash2 } from "lucide-react";
import Image from "next/image";
import { createHeroSlideAction, updateHeroSlideAction } from "@/app/actions/hero.actions";
import { uploadMediaAction } from "@/app/actions/media.actions";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function HeroSlideModal({ slide, isOpen, onClose, onSuccess }) {
  const isEditing = Boolean(slide);

  const [title, setTitle] = useState(slide?.title || "");
  const [subtitle, setSubtitle] = useState(slide?.subtitle || "");
  const [description, setDescription] = useState(slide?.description || "");
  const [badgeText, setBadgeText] = useState(slide?.badgeText || "Pure Artisanal Essences");
  const [image, setImage] = useState(slide?.image || "");
  const [mobileImage, setMobileImage] = useState(slide?.mobileImage || "");
  const [storagePath, setStoragePath] = useState(slide?.storagePath || "");
  const [ctaText, setCtaText] = useState(slide?.ctaText || "Explore Collection");
  const [ctaLink, setCtaLink] = useState(slide?.ctaLink || "/products");
  const [secondaryCtaText, setSecondaryCtaText] = useState(slide?.secondaryCtaText || "");
  const [secondaryCtaLink, setSecondaryCtaLink] = useState(slide?.secondaryCtaLink || "");
  const [isActive, setIsActive] = useState(slide ? Boolean(slide.isActive) : true);
  const [sortOrder, setSortOrder] = useState(slide?.sortOrder ?? 0);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [mediaModalTarget, setMediaModalTarget] = useState("desktop");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (slide) {
      setTitle(slide.title || "");
      setSubtitle(slide.subtitle || "");
      setDescription(slide.description || "");
      setBadgeText(slide.badgeText || "Pure Artisanal Essences");
      setImage(slide.image || "");
      setMobileImage(slide.mobileImage || "");
      setStoragePath(slide.storagePath || "");
      setCtaText(slide.ctaText || "Explore Collection");
      setCtaLink(slide.ctaLink || "/products");
      setSecondaryCtaText(slide.secondaryCtaText || "");
      setSecondaryCtaLink(slide.secondaryCtaLink || "");
      setIsActive(Boolean(slide.isActive));
      setSortOrder(slide.sortOrder ?? 0);
    } else {
      setTitle("");
      setSubtitle("");
      setDescription("");
      setBadgeText("Pure Artisanal Essences");
      setImage("");
      setMobileImage("");
      setStoragePath("");
      setCtaText("Explore Collection");
      setCtaLink("/products");
      setSecondaryCtaText("");
      setSecondaryCtaLink("");
      setIsActive(true);
      setSortOrder(0);
    }
    setError("");
  }, [slide, isOpen]);

  if (!isOpen) return null;

  async function handleImageUpload(e, isMobile = false) {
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
        if (isMobile) {
          setMobileImage(res.url);
        } else {
          setImage(res.url);
          if (res.storagePath) setStoragePath(res.storagePath);
        }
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
    if (!title.trim()) {
      setError("Slide title is required.");
      return;
    }
    if (!image.trim()) {
      setError("Slide background image is required.");
      return;
    }

    setLoading(true);
    setError("");

    const payload = {
      title,
      subtitle,
      description,
      badgeText,
      image,
      mobileImage,
      storagePath,
      ctaText,
      ctaLink,
      secondaryCtaText,
      secondaryCtaLink,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl border border-gray-200 my-8 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-2.5">
            <ImageIcon className="w-5 h-5 text-[var(--color-gold)]" />
            <h3 className="text-base font-serif font-semibold text-gray-900">
              {isEditing ? "Edit Hero Banner Slide" : "Create New Hero Banner Slide"}
            </h3>
          </div>
          <button
            onClick={onClose}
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

          {/* Slide Title & Subtitle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Headline / Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Royal Oud & French Florals"
                className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Badge / Tagline
              </label>
              <input
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="e.g. Pure Artisanal Essences"
                className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Handcrafted Artisan Perfumery"
                className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Description Body
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Experience timeless elegance distilled into pure, concentrated perfume oils and signature creations."
              className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          {/* Main Background Image */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Desktop Background Image *
            </label>

            {image ? (
              <div className="relative h-44 w-full border border-gray-200 rounded-sm overflow-hidden bg-gray-900 group mb-2">
                <Image
                  src={image}
                  alt="Slide preview"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-white text-[11px] font-medium truncate">{title || "Slide Preview"}</span>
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
              <div className="border-2 border-dashed border-gray-300 rounded-sm p-4 text-center hover:border-[var(--color-gold)] transition-colors mb-2 space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMediaModalTarget("desktop");
                      setMediaModalOpen(true);
                    }}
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
                  onChange={(e) => handleImageUpload(e, false)}
                  className="hidden"
                />
                <label
                  htmlFor="hero-img-upload"
                  className="cursor-pointer flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900"
                >
                  {uploading ? (
                    <Loader2 size={20} className="animate-spin text-[var(--color-gold)]" />
                  ) : (
                    <Upload size={20} className="text-gray-400" />
                  )}
                  <span className="text-xs font-medium">
                    {uploading ? "Uploading image..." : "Upload Slide Image (1920x800 recommended)"}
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

          {/* Primary CTA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50/70 p-3.5 rounded-sm border border-gray-200/80">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Primary Button Text
              </label>
              <input
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                placeholder="e.g. Explore Collection"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Primary Button Link
              </label>
              <input
                type="text"
                value={ctaLink}
                onChange={(e) => setCtaLink(e.target.value)}
                placeholder="e.g. /products or /store"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-sm text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none bg-white"
              />
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50/70 p-3.5 rounded-sm border border-gray-200/80">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Secondary Button Text (Optional)
              </label>
              <input
                type="text"
                value={secondaryCtaText}
                onChange={(e) => setSecondaryCtaText(e.target.value)}
                placeholder="e.g. Discover Brands"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-sm text-xs focus:border-[var(--color-gold)] focus:outline-none bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Secondary Button Link (Optional)
              </label>
              <input
                type="text"
                value={secondaryCtaLink}
                onChange={(e) => setSecondaryCtaLink(e.target.value)}
                placeholder="e.g. /brands or /contact"
                className="w-full px-3 py-1.5 border border-gray-300 rounded-sm text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none bg-white"
              />
            </div>
          </div>

          {/* Sort Order & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Display Order (Lowest first)
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm text-xs font-semibold focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div className="pt-4 sm:pt-0">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 accent-[var(--color-gold)] rounded cursor-pointer"
                />
                <span className="text-xs font-semibold text-gray-800">
                  Slide Active &amp; Live on Homepage
                </span>
              </label>
              <span className="text-[10px] text-gray-400 block ml-6">
                Uncheck to hide slide without deleting it.
              </span>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="inline-flex items-center gap-2 px-5 py-2 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-semibold uppercase tracking-wider transition-colors rounded-sm shadow-xs disabled:opacity-50 cursor-pointer"
            >
              {loading && <Loader2 size={14} className="animate-spin" />}
              <span>{isEditing ? "Save Changes" : "Create Slide"}</span>
            </button>
          </div>
        </form>
      </div>

      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(item) => {
          if (item?.url) {
            if (mediaModalTarget === "mobile") {
              setMobileImage(item.url);
            } else {
              setImage(item.url);
              setStoragePath(item.storagePath || "");
            }
          }
        }}
        multiple={false}
        initialBucket="product-images"
        title="Select Hero Slide Image"
      />
    </div>
  );
}
