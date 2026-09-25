"use client";

import { useState, useEffect } from "react";
import { X, Upload, Loader2, Award, Image as ImageIcon } from "lucide-react";
import { createBrandAction, updateBrandAction } from "@/app/actions/brand.actions";
import { uploadMediaAction, deleteMediaAction } from "@/app/actions/media.actions";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function BrandFormModal({ brand, isOpen, onClose, onSuccess }) {
  const isEditing = Boolean(brand);

  const [name, setName] = useState(brand?.name || "");
  const [slug, setSlug] = useState(brand?.slug || "");
  const [description, setDescription] = useState(brand?.description || "");
  const [logo, setLogo] = useState(brand?.logo || "");
  const [storagePath, setStoragePath] = useState(brand?.storagePath || "");
  const [featured, setFeatured] = useState(brand ? Boolean(brand.featured) : false);
  const [isActive, setIsActive] = useState(brand ? Boolean(brand.isActive) : true);
  const [sortOrder, setSortOrder] = useState(brand?.sortOrder ?? 0);
  const [seoTitle, setSeoTitle] = useState(brand?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(brand?.seoDescription || "");

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (brand) {
      setName(brand.name || "");
      setSlug(brand.slug || "");
      setDescription(brand.description || "");
      setLogo(brand.logo || "");
      setStoragePath(brand.storagePath || "");
      setFeatured(Boolean(brand.featured));
      setIsActive(brand.isActive ?? true);
      setSortOrder(brand.sortOrder ?? 0);
      setSeoTitle(brand.seoTitle || "");
      setSeoDescription(brand.seoDescription || "");
    } else {
      setName("");
      setSlug("");
      setDescription("");
      setLogo("");
      setStoragePath("");
      setFeatured(false);
      setIsActive(true);
      setSortOrder(0);
      setSeoTitle("");
      setSeoDescription("");
    }
    setError("");
  }, [brand, isOpen]);

  if (!isOpen) return null;

  async function handleLogoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      setError("File exceeds the 25MB limit.");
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
        setLogo(res.url);
        setStoragePath(res.storagePath || "");
      } else {
        setError(res.error || "Failed to upload brand logo.");
      }
    } catch (err) {
      setError(err?.message || "Error uploading brand logo.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemoveLogo() {
    if (storagePath) {
      try {
        await deleteMediaAction("product-images", storagePath);
      } catch (err) {
        console.warn("Error deleting media file:", err);
      }
    }
    setLogo("");
    setStoragePath("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Brand Name is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim() || undefined,
        description: description.trim() || null,
        logo: logo.trim() || null,
        storagePath: storagePath.trim() || null,
        featured: Boolean(featured),
        isActive: Boolean(isActive),
        sortOrder: Number(sortOrder) || 0,
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
      };

      let res;
      if (isEditing) {
        res = await updateBrandAction(brand.id, payload);
      } else {
        res = await createBrandAction(payload);
      }

      if (res.success) {
        onSuccess(isEditing ? "Brand updated successfully!" : "Brand created successfully!");
        onClose();
      } else {
        setError(res.error || "Failed to save brand.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs">
      <div className="bg-white border border-gray-200 w-full max-w-2xl rounded-xs shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-[var(--color-ivory)] shrink-0">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[var(--color-gold)]" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-charcoal)]">
              {isEditing ? `Edit Brand: ${brand.name}` : "Create New Brand"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xs">
              {error}
            </div>
          )}

          {/* Name & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Brand Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dior, Tom Ford, Creed"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                URL Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="Auto-generated if empty"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          </div>

          {/* Logo Upload */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Brand Logo Image
            </label>
            <div className="flex items-center gap-4">
              {logo ? (
                <div className="relative w-20 h-20 border border-gray-200 bg-gray-50 flex items-center justify-center p-2 rounded-xs shrink-0 group">
                  <img
                    src={logo}
                    alt="Brand Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="absolute -top-1.5 -right-1.5 bg-red-600 text-white p-1 rounded-full shadow-xs hover:bg-red-700 transition-colors"
                    title="Remove logo"
                  >
                    <X size={10} />
                  </button>
                </div>
              ) : (
                <div className="w-20 h-20 border border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400 rounded-xs shrink-0">
                  <ImageIcon size={20} />
                  <span className="text-[9px] mt-1">No Logo</span>
                </div>
              )}

              <div className="flex-1 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMediaModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black text-xs font-medium rounded-xs transition-colors"
                >
                  <ImageIcon size={14} />
                  <span>Choose from Media Library</span>
                </button>
                <label className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 bg-white hover:bg-gray-50 text-xs text-gray-700 font-medium cursor-pointer rounded-xs transition-colors">
                  {uploading ? (
                    <Loader2 size={14} className="animate-spin text-[var(--color-gold)]" />
                  ) : (
                    <Upload size={14} />
                  )}
                  <span>{uploading ? "Uploading..." : logo ? "Change (Upload)" : "Upload from Device"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </label>
                <p className="text-[10px] text-gray-400 mt-1 w-full">
                  PNG, SVG, or JPG with transparent or light background recommended. Max 25MB.
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short bio or history of this fragrance house..."
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          {/* Controls: Featured, Active, Sort Order */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3.5 bg-gray-50/70 border border-gray-200/80 rounded-xs">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-1.5 border border-gray-300 text-xs bg-white focus:outline-none"
              />
              <span className="text-[10px] text-gray-400">Lower appears first</span>
            </div>

            <div className="flex items-center gap-2 sm:pt-6">
              <input
                id="brandFeatured"
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 text-[var(--color-gold)] border-gray-300 rounded-xs"
              />
              <label htmlFor="brandFeatured" className="text-xs font-medium text-gray-700 cursor-pointer">
                Feature on Homepage
              </label>
            </div>

            <div className="flex items-center gap-2 sm:pt-6">
              <input
                id="brandActive"
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 text-[var(--color-gold)] border-gray-300 rounded-xs"
              />
              <label htmlFor="brandActive" className="text-xs font-medium text-gray-700 cursor-pointer">
                Active / Published
              </label>
            </div>
          </div>

          {/* SEO fields */}
          <div className="border-t border-gray-100 pt-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-800">
              SEO Optimization (Optional)
            </h3>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                SEO Meta Title
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="e.g. Dior Perfumes & Impressions in Pakistan | Authentic Fragrances"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                SEO Meta Description
              </label>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Meta description for search engine ranking..."
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="btn-luxury btn-luxury-dark !py-2 !px-6 text-xs flex items-center gap-2 disabled:opacity-50"
            >
              {loading && <Loader2 size={13} className="animate-spin" />}
              <span>{isEditing ? "Save Changes" : "Create Brand"}</span>
            </button>
          </div>
        </form>
      </div>

      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(item) => {
          if (item?.url) {
            setLogo(item.url);
            setStoragePath(item.storagePath || "");
          }
        }}
        multiple={false}
        initialBucket="product-images"
        title="Select Brand Logo"
      />
    </div>
  );
}
