"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Upload,
  Search,
  Trash2,
  Copy,
  Check,
  Eye,
  RefreshCw,
  Image as ImageIcon,
  FolderOpen,
  X,
  ExternalLink,
  Layers,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { listMediaAction, uploadMediaAction, deleteMediaAction } from "@/app/actions/media.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function MediaLibraryClient() {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bucket, setBucket] = useState("all");
  const [search, setSearch] = useState("");
  const [copiedUrl, setCopiedUrl] = useState("");
  const [bucketsList, setBucketsList] = useState([]);

  // Modals state
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await listMediaAction({ bucket, search, limit: 100 });
      if (res.success) {
        setMediaList(res.media || []);
        if (res.buckets) {
          setBucketsList(res.buckets);
        }
      } else {
        setError(res.error || "Failed to load media assets.");
      }
    } catch (err) {
      setError(err?.message || "Failed to fetch media from storage.");
    } finally {
      setLoading(false);
    }
  }, [bucket, search]);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  function copyToClipboard(url) {
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(""), 2000);
    });
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await deleteMediaAction(deleteTarget.bucket, deleteTarget.storagePath || deleteTarget.url);
      if (res.success) {
        if (res.deleted === false) {
          alert(res.message || "This file is still in use and was not deleted.");
          return;
        }
        setMediaList((prev) => prev.filter((item) => item.url !== deleteTarget.url));
        setDeleteTarget(null);
        if (previewItem?.url === deleteTarget.url) {
          setPreviewItem(null);
        }
      } else {
        alert(res.error || "Failed to delete file.");
      }
    } catch (err) {
      alert(err?.message || "Error deleting file from storage.");
    } finally {
      setDeleting(false);
    }
  }

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return "—";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  }

  function formatDate(isoStr) {
    if (!isoStr) return "";
    try {
      return new Date(isoStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  }

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xs border border-gray-200 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-serif font-semibold text-gray-900">
              Media Library
            </h1>
            <span className="px-2 py-0.5 bg-[var(--color-cream-light)] text-[var(--color-charcoal)] border border-[var(--color-gold)]/40 rounded-full text-[11px] font-semibold">
              {mediaList.length} Assets
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Browse, upload, and reuse all uploaded fragrance photos and media assets across your store.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchMedia}
            disabled={loading}
            title="Refresh assets"
            className="p-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xs disabled:opacity-40 transition-colors"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          </button>

          <button
            type="button"
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-black text-xs font-semibold uppercase tracking-wider rounded-xs shadow-xs transition-colors"
          >
            <Upload size={14} />
            <span>Upload New Media</span>
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH TOOLBAR */}
      <div className="bg-white p-4 rounded-xs border border-gray-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        {/* Bucket filter pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold mr-1 flex items-center gap-1">
            <FolderOpen size={13} />
            <span>Bucket:</span>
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
              className={`px-3 py-1.5 text-xs rounded-xs border transition-colors ${
                bucket === b.id
                  ? "bg-[var(--color-charcoal)] text-white border-[var(--color-charcoal)] font-semibold shadow-xs"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assets by name..."
            className="w-full pl-9 pr-8 py-1.5 text-xs border border-gray-300 rounded-xs focus:outline-none focus:border-[var(--color-gold)]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* ERROR ALERT */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 rounded-xs">
          <AlertCircle size={15} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* MEDIA GRID */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 18 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xs overflow-hidden shadow-2xs space-y-2 p-2 animate-pulse"
            >
              <div className="aspect-square bg-gray-200 rounded-xs" />
              <div className="h-3 bg-gray-200 rounded-xs w-3/4" />
              <div className="h-2.5 bg-gray-200 rounded-xs w-1/2" />
            </div>
          ))}
        </div>
      ) : mediaList.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xs p-16 text-center space-y-4 shadow-2xs">
          <div className="w-14 h-14 rounded-full bg-[var(--color-cream-light)] text-[var(--color-gold)] flex items-center justify-center mx-auto">
            <ImageIcon size={28} />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-base font-semibold text-gray-900">
              No Media Assets Found
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              {search
                ? `No images matched your query "${search}". Try clearing filters.`
                : "Your Supabase storage bucket is empty. Upload your first product, category, or banner photo to start building your library."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-gold)] text-black text-xs font-semibold rounded-xs hover:bg-[var(--color-gold-light)] transition-colors"
          >
            <Upload size={14} />
            <span>Upload Photos Now</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {mediaList.map((item) => {
            const isCopied = copiedUrl === item.url;

            return (
              <div
                key={item.id || item.url}
                className="group bg-white border border-gray-200 hover:border-[var(--color-gold)] rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                {/* Image Container with Actions Overlay */}
                <div className="relative aspect-square bg-gray-50 overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.name || "Media"}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = "/images/premium-perfumes.JPG";
                    }}
                  />

                  {/* Bucket Badge */}
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-xs text-white text-[9px] uppercase tracking-wider font-semibold rounded-xs">
                    {item.bucket ? item.bucket.replace("-images", "") : "Media"}
                  </span>

                  {/* Hover Actions Toolbar */}
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      title="Inspect / Preview"
                      className="w-8 h-8 rounded-full bg-white text-gray-800 hover:bg-[var(--color-gold)] hover:text-black flex items-center justify-center transition-colors shadow-md"
                    >
                      <Eye size={14} />
                    </button>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(item.url)}
                      title="Copy Public URL"
                      className="w-8 h-8 rounded-full bg-white text-gray-800 hover:bg-[var(--color-gold)] hover:text-black flex items-center justify-center transition-colors shadow-md"
                    >
                      {isCopied ? (
                        <Check size={14} className="text-emerald-600" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      title="Delete from Storage"
                      className="w-8 h-8 rounded-full bg-white text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors shadow-md"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Metadata Card Footer */}
                <div className="p-2.5 space-y-1">
                  <p
                    className="text-xs font-medium text-gray-900 truncate"
                    title={item.name}
                  >
                    {item.name || "Untitled Asset"}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-gray-400">
                    <span>{formatBytes(item.size)}</span>
                    <span>{formatDate(item.createdAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* LIGHTBOX / PREVIEW MODAL */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-white rounded-xs shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left: Full size image */}
            <div className="md:w-3/5 bg-gray-900 flex items-center justify-center p-4">
              <img
                src={previewItem.url}
                alt={previewItem.name}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            {/* Right: Asset metadata & actions */}
            <div className="md:w-2/5 p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="font-serif text-base font-semibold text-gray-900">
                    Asset Details
                  </h3>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="p-1 text-gray-400 hover:text-black"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="mt-4 space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">
                      File Name
                    </label>
                    <p className="font-medium text-gray-900 break-all">{previewItem.name}</p>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">
                      Storage Bucket
                    </label>
                    <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-800 rounded-xs font-mono text-[11px]">
                      {previewItem.bucket}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">
                        File Size
                      </label>
                      <p className="text-gray-700">{formatBytes(previewItem.size)}</p>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">
                        Uploaded
                      </label>
                      <p className="text-gray-700">{formatDate(previewItem.createdAt)}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 block mb-0.5">
                      Public CDN URL
                    </label>
                    <div className="flex items-center gap-1.5 mt-1">
                      <input
                        type="text"
                        readOnly
                        value={previewItem.url}
                        className="w-full px-2.5 py-1 text-[11px] bg-gray-50 border border-gray-200 text-gray-600 rounded-xs font-mono select-all focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => copyToClipboard(previewItem.url)}
                        title="Copy URL"
                        className="p-1.5 border border-gray-300 hover:bg-gray-100 rounded-xs shrink-0"
                      >
                        {copiedUrl === previewItem.url ? (
                          <Check size={13} className="text-emerald-600" />
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <a
                  href={previewItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--color-gold)] hover:underline font-medium"
                >
                  <span>Open in tab</span>
                  <ExternalLink size={12} />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setDeleteTarget(previewItem);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 border border-red-200 rounded-xs transition-colors"
                >
                  <Trash2 size={13} />
                  <span>Delete Asset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Image from Storage?"
        message={`Are you sure you want to permanently delete "${deleteTarget?.name}" from Supabase Storage? Any products or pages referencing this URL will no longer be able to load it.`}
        confirmText="Permanently Delete"
        cancelText="Cancel"
        variant="danger"
        loading={deleting}
      />

      {/* UPLOAD MODAL */}
      <MediaLibraryModal
        isOpen={uploadModalOpen}
        onClose={() => {
          setUploadModalOpen(false);
          fetchMedia();
        }}
        onSelect={(selected) => {
          setUploadModalOpen(false);
          fetchMedia();
        }}
        title="Upload & Manage Media"
        multiple={true}
      />
    </div>
  );
}
