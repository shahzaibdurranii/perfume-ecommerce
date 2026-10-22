"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  Upload,
  Search,
  Check,
  RefreshCw,
  Image as ImageIcon,
  Layers,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { listMediaAction, uploadMediaAction } from "@/app/actions/media.actions";

/**
 * Luxury Media Library Modal
 *
 * Allows administrators to:
 * 1. Browse, search, and filter existing media sitting in Supabase Storage and DB.
 * 2. Select single or multiple images to insert directly into any form without re-uploading.
 * 3. Upload new images directly within the modal and immediately select them.
 */
export default function MediaLibraryModal({
  isOpen,
  onClose,
  onSelect,
  multiple = false,
  initialBucket = "all",
  title = "Select from Media Library",
}) {
  const [activeTab, setActiveTab] = useState("library"); // "library" | "upload"
  const [bucket, setBucket] = useState(initialBucket);
  const [search, setSearch] = useState("");
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedItems, setSelectedItems] = useState([]); // array of item objects
  const [bucketsList, setBucketsList] = useState([]);

  // Upload Tab state
  const [uploading, setUploading] = useState(false);
  const [uploadBucket, setUploadBucket] = useState(
    initialBucket !== "all" ? initialBucket : "product-images"
  );
  const [uploadError, setUploadError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  // Sync bucket when initialBucket changes
  useEffect(() => {
    if (initialBucket) {
      setBucket(initialBucket);
      if (initialBucket !== "all") {
        setUploadBucket(initialBucket);
      }
    }
  }, [initialBucket]);

  // Load media items
  const loadMedia = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await listMediaAction({ bucket, search, limit: 120 });
      if (res.success) {
        setMediaList(res.media || []);
        if (res.buckets) {
          setBucketsList(res.buckets);
        }
      } else {
        setError(res.error || "Failed to load media assets.");
      }
    } catch (err) {
      setError(err?.message || "Failed to connect to storage service.");
    } finally {
      setLoading(false);
    }
  }, [bucket, search]);

  useEffect(() => {
    if (isOpen) {
      loadMedia();
      setSelectedItems([]);
      setActiveTab("library");
    }
  }, [isOpen, bucket, search, loadMedia]);

  // Close on Escape key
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

  function toggleItemSelection(item) {
    if (multiple) {
      const exists = selectedItems.some((s) => s.url === item.url);
      if (exists) {
        setSelectedItems(selectedItems.filter((s) => s.url !== item.url));
      } else {
        setSelectedItems([...selectedItems, item]);
      }
    } else {
      if (selectedItems.length > 0 && selectedItems[0].url === item.url) {
        setSelectedItems([]);
      } else {
        setSelectedItems([item]);
      }
    }
  }

  function handleConfirmSelection() {
    if (selectedItems.length === 0) return;
    if (multiple) {
      onSelect(selectedItems);
    } else {
      onSelect(selectedItems[0]);
    }
    onClose();
  }

  // Direct File Upload from Modal
  async function handleFileUpload(files) {
    const fileList = Array.from(files || []);
    if (fileList.length === 0) return;

    setUploading(true);
    setUploadError("");

    const newlyUploaded = [];

    for (const file of fileList) {
      if (file.size > 25 * 1024 * 1024) {
        setUploadError(`"${file.name}" exceeds the 25MB file size limit.`);
        continue;
      }

      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("bucket", uploadBucket);

        const res = await uploadMediaAction(formData);
        if (res.success) {
          const itemObj = {
            id: res.storagePath || res.url,
            name: file.name,
            bucket: uploadBucket,
            url: res.url,
            storagePath: res.storagePath,
            size: file.size,
            createdAt: new Date().toISOString(),
            source: "storage",
          };
          newlyUploaded.push(itemObj);
        } else {
          setUploadError(res.error || `Failed to upload "${file.name}".`);
        }
      } catch (err) {
        setUploadError(err?.message || "Error uploading file.");
      }
    }

    setUploading(false);

    if (newlyUploaded.length > 0) {
      // Prepend to media list
      setMediaList((prev) => [...newlyUploaded, ...prev]);
      // Auto-select the newly uploaded item(s)
      if (multiple) {
        setSelectedItems((prev) => [...prev, ...newlyUploaded]);
      } else {
        setSelectedItems([newlyUploaded[0]]);
      }
      // Switch back to library view so user sees it selected
      setActiveTab("library");
    }
  }

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return "";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs animate-fade-in">
      <div
        className="bg-white w-full max-w-5xl h-[88vh] max-h-[820px] rounded-xs shadow-2xl flex flex-col overflow-hidden border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-[var(--color-cream-light)] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-charcoal)] text-[var(--color-gold)] flex items-center justify-center">
              <ImageIcon size={16} />
            </div>
            <div>
              <h2 className="text-sm font-serif font-semibold text-gray-900 tracking-wide">
                {title}
              </h2>
              <p className="text-[11px] text-gray-500">
                Reuse existing assets from Supabase Storage or upload new ones
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* TAB SELECTOR */}
            <div className="flex bg-white border border-gray-200 p-0.5 rounded-xs">
              <button
                type="button"
                onClick={() => setActiveTab("library")}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === "library"
                    ? "bg-[var(--color-charcoal)] text-white shadow-xs"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                Media Library
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("upload")}
                className={`px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                  activeTab === "upload"
                    ? "bg-[var(--color-charcoal)] text-white shadow-xs"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                <Upload size={12} />
                <span>Upload New</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-200 rounded-xs transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* TAB 1: MEDIA LIBRARY BROWSER */}
        {activeTab === "library" && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* FILTERS & SEARCH TOOLBAR */}
            <div className="px-6 py-3 border-b border-gray-100 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mr-1">
                  Folder:
                </span>
                {(bucketsList.length > 0
                  ? bucketsList
                  : [
                      { id: "all", label: "All Media" },
                      { id: "product-images", label: "Products" },
                      { id: "category-images", label: "Categories" },
                      { id: "blog-images", label: "Blog" },
                      { id: "testimonial-images", label: "Testimonials" },
                    ]
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBucket(b.id)}
                    className={`px-2.5 py-1 text-xs rounded-xs border transition-colors ${
                      bucket === b.id
                        ? "bg-[var(--color-gold)] text-black border-[var(--color-gold)] font-semibold"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 flex-1 max-w-xs justify-end">
                <div className="relative w-full">
                  <Search
                    size={14}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by filename..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-xs focus:outline-none focus:border-[var(--color-gold)]"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    >
                      &times;
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={loadMedia}
                  disabled={loading}
                  title="Refresh Media"
                  className="p-1.5 border border-gray-200 text-gray-600 hover:text-black hover:bg-gray-50 rounded-xs disabled:opacity-40"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                </button>
              </div>
            </div>

            {/* ERROR BANNER */}
            {error && (
              <div className="mx-6 mt-3 p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 rounded-xs">
                <AlertCircle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* MEDIA GRID CONTAINER */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
              {loading ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3.5">
                  {Array.from({ length: 24 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="aspect-square bg-gray-200 animate-pulse rounded-xs"
                    />
                  ))}
                </div>
              ) : mediaList.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-3">
                    <ImageIcon size={24} />
                  </div>
                  <h3 className="font-serif text-sm font-medium text-gray-800">
                    No Media Found
                  </h3>
                  <p className="text-xs text-gray-500 max-w-sm mt-1 mb-4">
                    {search
                      ? `No images matched "${search}". Try clearing your search.`
                      : "No images found in this folder yet. Upload new images to build your store library."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("upload")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--color-charcoal)] text-white text-xs font-semibold hover:bg-[var(--color-gold)] hover:text-black transition-colors rounded-xs"
                  >
                    <Upload size={13} />
                    <span>Upload New Photo</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3.5">
                  {mediaList.map((item) => {
                    const isSelected = selectedItems.some((s) => s.url === item.url);
                    const formattedSize = formatBytes(item.size);

                    return (
                      <div
                        key={item.id || item.url}
                        onClick={() => toggleItemSelection(item)}
                        className={`group relative aspect-square bg-white rounded-xs border-2 cursor-pointer transition-all duration-150 overflow-hidden flex flex-col ${
                          isSelected
                            ? "border-[var(--color-gold)] ring-2 ring-[var(--color-gold)]/30 shadow-md"
                            : "border-gray-200 hover:border-gray-400 hover:shadow-xs"
                        }`}
                      >
                        {/* Image Preview */}
                        <img
                          src={item.url}
                          alt={item.name || "Media"}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.src = "/images/premium-perfumes.JPG";
                          }}
                        />

                        {/* Selection Checkmark Badge */}
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-[var(--color-gold)] text-black rounded-full flex items-center justify-center shadow-md animate-scale-in">
                            <Check size={12} strokeWidth={3} />
                          </div>
                        )}

                        {/* Hover Overlay with Metadata */}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-1.5 pt-4 text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                          <p className="truncate font-medium">{item.name}</p>
                          <div className="flex items-center justify-between text-[9px] text-gray-300">
                            <span className="uppercase">{item.bucket.replace("-images", "")}</span>
                            {formattedSize && <span>{formattedSize}</span>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* MODAL FOOTER / SELECTION ACTION BAR */}
            <div className="px-6 py-3.5 border-t border-gray-200 bg-white flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                {selectedItems.length > 0 ? (
                  <>
                    <div className="flex -space-x-2 overflow-hidden">
                      {selectedItems.slice(0, 4).map((s, idx) => (
                        <img
                          key={idx}
                          src={s.url}
                          alt=""
                          className="w-8 h-8 rounded-full border-2 border-white object-cover"
                        />
                      ))}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-900">
                        {selectedItems.length === 1
                          ? selectedItems[0].name
                          : `${selectedItems.length} images selected`}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {multiple
                          ? "Click 'Insert Selected' to attach these images to the form"
                          : "Ready to insert into your form"}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-gray-500 italic">
                    Select an image from the library above to reuse it
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedItems([])}
                    className="px-3 py-1.5 text-xs text-gray-600 hover:text-black hover:underline"
                  >
                    Clear Selection
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-1.5 border border-gray-300 text-xs text-gray-700 hover:bg-gray-100 rounded-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSelection}
                  disabled={selectedItems.length === 0}
                  className="px-5 py-1.5 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-black text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed rounded-xs shadow-xs transition-colors"
                >
                  {multiple
                    ? `Insert Selected (${selectedItems.length})`
                    : "Insert Image"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: UPLOAD NEW MEDIA */}
        {activeTab === "upload" && (
          <div className="flex-1 flex flex-col p-8 overflow-y-auto">
            <div className="max-w-xl mx-auto w-full space-y-6 my-auto">
              <div className="text-center space-y-1">
                <h3 className="font-serif text-lg font-medium text-gray-900">
                  Upload Media to Storage
                </h3>
                <p className="text-xs text-gray-500">
                  Files uploaded here will be stored in Supabase and automatically available to reuse anywhere.
                </p>
              </div>

              {/* Bucket Selection */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Select Destination Folder / Bucket:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "product-images", label: "Products" },
                    { id: "category-images", label: "Categories" },
                    { id: "blog-images", label: "Blog" },
                    { id: "testimonial-images", label: "Testimonials" },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setUploadBucket(b.id)}
                      className={`p-2.5 text-xs border rounded-xs text-center transition-colors ${
                        uploadBucket === b.id
                          ? "border-[var(--color-gold)] bg-[var(--color-cream-light)] text-[var(--color-charcoal)] font-semibold shadow-xs"
                          : "border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Drag and Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleFileUpload(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xs p-10 text-center cursor-pointer transition-colors ${
                  dragOver
                    ? "border-[var(--color-gold)] bg-amber-50/50"
                    : "border-gray-300 hover:border-gray-400 bg-gray-50/60"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple={multiple}
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  onChange={(e) => handleFileUpload(e.target.files)}
                  disabled={uploading}
                  className="hidden"
                />

                {uploading ? (
                  <div className="space-y-3 py-4">
                    <Loader2 size={32} className="animate-spin text-[var(--color-gold)] mx-auto" />
                    <p className="text-xs font-medium text-gray-700">
                      Uploading to Supabase Storage...
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Please wait while the media is being processed.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 py-4">
                    <div className="w-12 h-12 rounded-full bg-white shadow-xs border border-gray-200 flex items-center justify-center mx-auto text-[var(--color-gold)]">
                      <Upload size={22} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800">
                        Drag and drop your images here, or{" "}
                        <span className="text-[var(--color-gold)] underline">browse device</span>
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">
                        Supports JPG, PNG, WEBP, GIF, AVIF up to 25MB each
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Upload Error Alert */}
              {uploadError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 rounded-xs">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
