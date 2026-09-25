"use client";

import { useState, useEffect } from "react";
import { X, Plus, Trash2, Upload, Loader2, Image as ImageIcon } from "lucide-react";
import { ATTRIBUTE_TYPES } from "@/lib/constants";
import { createCategoryAction, updateCategoryAction } from "@/app/actions/category.actions";
import { uploadMediaAction, deleteMediaAction } from "@/app/actions/media.actions";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function CategoryFormModal({ category, parentCategories = [], isOpen, onClose, onSuccess }) {
  const isEditing = Boolean(category);

  const [name, setName] = useState(category?.name || "");
  const [slug, setSlug] = useState(category?.slug || "");
  const [description, setDescription] = useState(category?.description || "");
  const [image, setImage] = useState(category?.image || "");
  const [parentId, setParentId] = useState(category?.parentId || "");
  const [isActive, setIsActive] = useState(category ? Boolean(category.isActive) : true);
  const [featured, setFeatured] = useState(category ? Boolean(category.featured) : false);
  const [sortOrder, setSortOrder] = useState(category?.sortOrder ?? 0);
  const [seoTitle, setSeoTitle] = useState(category?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(category?.seoDescription || "");

  // Dynamic attributes list: [ { id, name, type, isRequired, options: ["Glass", "Plastic"] } ]
  const [attributes, setAttributes] = useState(
    category?.attributes?.map((attr) => ({
      id: attr.id,
      name: attr.name,
      type: attr.type,
      isRequired: attr.isRequired,
      options: attr.options?.map((o) => (typeof o === "string" ? o : o.value)) || [],
      newOptionInput: "",
    })) || []
  );

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [error, setError] = useState("");

  // Sync states whenever category prop or isOpen changes
  useEffect(() => {
    if (!isOpen) return;

    if (category) {
      setName(category.name || "");
      setSlug(category.slug || "");
      setDescription(category.description || "");
      setImage(category.image || "");
      setParentId(category.parentId || "");
      setIsActive(category.isActive ?? true);
      setFeatured(Boolean(category.featured));
      setSortOrder(category.sortOrder ?? 0);
      setSeoTitle(category.seoTitle || "");
      setSeoDescription(category.seoDescription || "");
      setAttributes(
        category.attributes?.map((attr) => ({
          id: attr.id,
          name: attr.name || "",
          type: attr.type || "TEXT",
          isRequired: Boolean(attr.isRequired),
          options: attr.options?.map((o) => (typeof o === "string" ? o : o.value)) || [],
          newOptionInput: "",
        })) || []
      );
    } else {
      setName("");
      setSlug("");
      setDescription("");
      setImage("");
      setParentId("");
      setIsActive(true);
      setFeatured(false);
      setSortOrder(0);
      setSeoTitle("");
      setSeoDescription("");
      setAttributes([]);
    }
    setError("");
  }, [category, isOpen]);

  if (!isOpen) return null;

  function addAttribute() {
    setAttributes([
      ...attributes,
      { name: "", type: "TEXT", isRequired: false, options: [], newOptionInput: "" },
    ]);
  }

  function removeAttribute(index) {
    setAttributes(attributes.filter((_, idx) => idx !== index));
  }

  function updateAttrField(index, field, value) {
    const updated = [...attributes];
    updated[index][field] = value;
    setAttributes(updated);
  }

  function addOptionToAttribute(attrIndex) {
    const attr = attributes[attrIndex];
    const val = attr.newOptionInput?.trim();
    if (!val || attr.options.includes(val)) return;

    const updated = [...attributes];
    updated[attrIndex].options.push(val);
    updated[attrIndex].newOptionInput = "";
    setAttributes(updated);
  }

  function removeOptionFromAttribute(attrIndex, optIndex) {
    const updated = [...attributes];
    updated[attrIndex].options = updated[attrIndex].options.filter((_, idx) => idx !== optIndex);
    setAttributes(updated);
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      setError("Image size exceeds the 25MB limit.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", "category-images");

      const res = await uploadMediaAction(formData);
      if (res.success) {
        setImage(res.url);
      } else {
        setError(res.error || "Failed to upload category image.");
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred during image upload.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemoveImage() {
    const oldImage = image;
    setImage("");
    if (oldImage) {
      deleteMediaAction("category-images", oldImage).catch(() => {});
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim() || undefined,
        description: description.trim() || null,
        image: image || null,
        parentId: parentId || null,
        isActive,
        featured: Boolean(featured),
        sortOrder: Number(sortOrder) || 0,
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
        attributes: attributes
          .filter((attr) => attr.name.trim())
          .map((attr) => ({
            id: attr.id || undefined,
            name: attr.name.trim(),
            type: attr.type,
            isRequired: Boolean(attr.isRequired),
            options: attr.options,
          })),
      };

      let res;
      if (isEditing) {
        res = await updateCategoryAction(category.id, payload);
      } else {
        res = await createCategoryAction(payload);
      }

      if (res.success) {
        onSuccess?.();
        onClose();
      } else {
        setError(res.error || "Failed to save category.");
      }
    } catch {
      setError("An error occurred while saving category.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded-xs shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              {isEditing ? "Edit Category & Attributes" : "Create New Category"}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Define category details and custom attributes for its products.
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 p-1">
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 space-y-6 flex-1">
          {error && (
            <div className="p-3 text-xs bg-red-50 border border-red-200 text-red-700">
              {error}
            </div>
          )}

          {/* Basic Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Perfume Oils, Packaging, Glass Bottles"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                URL Slug (Optional)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="Leave blank to auto-generate from name"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Parent Category (Optional)
              </label>
              <select
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none bg-white"
              >
                <option value="">None (Top-Level Category)</option>
                {parentCategories
                  .filter((c) => !category || c.id !== category.id)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
                />
              </div>
              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2 cursor-pointer pb-2.5">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 accent-[var(--color-gold)] cursor-pointer"
                  />
                  <span className="text-xs font-medium text-gray-700">Active</span>
                </label>
              </div>
              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2 cursor-pointer pb-2.5">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[var(--color-gold)] cursor-pointer"
                  />
                  <span className="text-xs font-semibold text-[var(--color-gold)]">Feature on Home</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of this category..."
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          {/* Image Upload to Supabase */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Category Banner / Icon
            </label>
            <div className="flex flex-wrap items-center gap-3">
              {image && (
                <div className="relative w-16 h-16 border border-gray-200 overflow-hidden shrink-0">
                  <img src={image} alt="Category" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-0 right-0 bg-red-600 text-white p-0.5"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black text-xs font-medium transition-colors"
              >
                <ImageIcon size={14} />
                <span>Choose from Media Library</span>
              </button>
              <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 border border-gray-300 bg-gray-50 text-xs text-gray-700 hover:bg-gray-100">
                {uploading ? (
                  <>
                    <Loader2 size={14} className="animate-spin text-[var(--color-gold)]" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload size={14} />
                    <span>{image ? "Change Image (Upload)" : "Upload from Device"}</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* DYNAMIC CATEGORY ATTRIBUTES BUILDER */}
          <div className="border-t border-gray-200 pt-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                  Category Attributes
                </h3>
                <p className="text-[11px] text-gray-500">
                  Define custom product attributes for this category (e.g. Material, Bottle Type, MOQ, Concentration).
                </p>
              </div>
              <button
                type="button"
                onClick={addAttribute}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-gold)] hover:underline"
              >
                <Plus size={14} />
                <span>Add Attribute</span>
              </button>
            </div>

            {attributes.length === 0 ? (
              <div className="p-4 bg-gray-50 text-center text-xs text-gray-400 border border-dashed border-gray-200">
                No custom attributes configured yet. Click &quot;Add Attribute&quot; to configure custom specs.
              </div>
            ) : (
              <div className="space-y-4">
                {attributes.map((attr, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-gray-50 border border-gray-200 rounded-xs space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={attr.name}
                        onChange={(e) => updateAttrField(idx, "name", e.target.value)}
                        placeholder="Attribute Name (e.g. Material, MOQ)"
                        className="flex-1 px-2.5 py-1.5 bg-white border border-gray-300 text-xs focus:outline-none"
                      />

                      <select
                        value={attr.type}
                        onChange={(e) => updateAttrField(idx, "type", e.target.value)}
                        className="px-2.5 py-1.5 bg-white border border-gray-300 text-xs focus:outline-none"
                      >
                        {ATTRIBUTE_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>

                      <label className="flex items-center gap-1.5 text-xs text-gray-600 px-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={attr.isRequired}
                          onChange={(e) => updateAttrField(idx, "isRequired", e.target.checked)}
                          className="w-3.5 h-3.5 text-[var(--color-gold)]"
                        />
                        <span>Req</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => removeAttribute(idx)}
                        className="text-gray-400 hover:text-red-600 p-1"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    {/* If SELECT or MULTI_SELECT, manage option chips */}
                    {["SELECT", "MULTI_SELECT"].includes(attr.type) && (
                      <div className="pl-2 border-l-2 border-[var(--color-gold)] space-y-2">
                        <span className="text-[11px] font-medium text-gray-600 block">
                          Options List:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {attr.options.map((opt, optIdx) => (
                            <span
                              key={optIdx}
                              className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-300 text-[11px] text-gray-700"
                            >
                              {opt}
                              <button
                                type="button"
                                onClick={() => removeOptionFromAttribute(idx, optIdx)}
                                className="text-gray-400 hover:text-red-500"
                              >
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={attr.newOptionInput || ""}
                            onChange={(e) => updateAttrField(idx, "newOptionInput", e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addOptionToAttribute(idx);
                              }
                            }}
                            placeholder="Add option (e.g. Glass, Plastic) & press Enter"
                            className="px-2 py-1 bg-white border border-gray-300 text-[11px] flex-1 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => addOptionToAttribute(idx)}
                            className="px-2.5 py-1 bg-gray-200 hover:bg-gray-300 text-[11px] text-gray-800"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SEO Fields */}
          <div className="border-t border-gray-200 pt-5 space-y-3">
            <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
              Search Engine Optimization (SEO)
            </h3>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                SEO Meta Title
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Buy Premium Glass Bottles in Karachi | Wholesale & Retail"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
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
                placeholder="Explore authentic, high-quality bottles and packaging in Pakistan..."
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="border-t border-gray-200 pt-4 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 text-xs font-medium text-white bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {loading && <Loader2 size={13} className="animate-spin" />}
              <span>{isEditing ? "Update Category" : "Save Category"}</span>
            </button>
          </div>
        </form>
      </div>

      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(item) => {
          if (item?.url) setImage(item.url);
        }}
        multiple={false}
        initialBucket="category-images"
        title="Select Category Banner"
      />
    </div>
  );
}
