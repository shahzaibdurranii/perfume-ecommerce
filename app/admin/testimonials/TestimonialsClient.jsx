"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Star, Trash2, Edit2, X, Upload, Loader2, MessageSquareQuote, Image as ImageIcon } from "lucide-react";
import {
  createTestimonialAction,
  updateTestimonialAction,
  deleteTestimonialAction,
} from "@/app/actions/testimonial.actions";
import { uploadMediaAction, deleteMediaAction } from "@/app/actions/media.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function TestimonialsClient({ initialTestimonials = [] }) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  // Modal states
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  // Form State
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [company, setCompany] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [isActive, setIsActive] = useState(true);
  const [sortOrder, setSortOrder] = useState(0);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [error, setError] = useState("");

  function openCreate() {
    setEditing(null);
    setName("");
    setDesignation("");
    setCompany("");
    setImage("");
    setContent("");
    setRating(5);
    setIsActive(true);
    setSortOrder(initialTestimonials.length);
    setError("");
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditing(item);
    setName(item.name);
    setDesignation(item.designation || "");
    setCompany(item.company || "");
    setImage(item.image || "");
    setContent(item.content);
    setRating(item.rating);
    setIsActive(item.isActive);
    setSortOrder(item.sortOrder);
    setError("");
    setModalOpen(true);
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
      formData.append("bucket", "testimonial-images");

      const res = await uploadMediaAction(formData);
      if (res.success) {
        setImage(res.url);
      } else {
        setError(res.error || "Failed to upload avatar.");
      }
    } catch (err) {
      setError(err?.message || "Failed to upload avatar.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemoveImage() {
    const old = image;
    setImage("");
    if (old) {
      deleteMediaAction("testimonial-images", old).catch(() => {});
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = {
        name,
        designation,
        company,
        image,
        content,
        rating: Number(rating),
        isActive,
        sortOrder: Number(sortOrder),
      };

      if (editing) {
        await updateTestimonialAction(editing.id, data);
      } else {
        await createTestimonialAction(data);
      }

      setModalOpen(false);
      router.refresh();
    } catch {
      setError("Failed to save testimonial.");
    } finally {
      setLoading(false);
    }
  }

  function handleDeleteClick(item) {
    setItemToDelete(item);
  }

  async function handleConfirmDelete() {
    if (!itemToDelete) return;
    setIsDeleting(true);

    try {
      await deleteTestimonialAction(itemToDelete.id);
      setItemToDelete(null);
      router.refresh();
    } catch {
      setAlertState({
        isOpen: true,
        title: "Delete Failed",
        message: "Failed to delete testimonial.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-gray-900">
            Customer Testimonials
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Highlight client quotes, corporate fragrance clients, and buyer recommendations.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs shadow-xs"
        >
          <Plus size={15} />
          <span>New Testimonial</span>
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {initialTestimonials.length === 0 ? (
          <div className="text-center py-20 px-4">
            <MessageSquareQuote className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-gray-800">No testimonials yet</p>
            <p className="text-xs text-gray-400 mt-1">
              Add quotes to showcase on the homepage.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Designation / Company</th>
                  <th className="px-5 py-3">Quote</th>
                  <th className="px-5 py-3">Rating</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {initialTestimonials.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {t.image ? (
                          <img
                            src={t.image}
                            alt=""
                            className="w-8 h-8 rounded-full object-cover border border-gray-200"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600 text-[10px]">
                            {t.name[0]}
                          </div>
                        )}
                        <span className="font-semibold text-gray-900">{t.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">
                      {t.designation} {t.company ? `(${t.company})` : ""}
                    </td>
                    <td className="px-5 py-3.5 text-gray-600 max-w-sm truncate">
                      &quot;{t.content}&quot;
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={11}
                            className={
                              i < (t.rating || 5)
                                ? "text-amber-400 fill-amber-400"
                                : "text-gray-300 fill-none"
                            }
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          t.isActive ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {t.isActive ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(t)}
                          className="p-1.5 text-gray-500 hover:text-gray-900"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(t)}
                          className="p-1.5 text-gray-400 hover:text-red-600"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white border border-gray-200 rounded-xs shadow-xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-semibold text-gray-900">
                {editing ? "Edit Testimonial" : "Create Testimonial"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-700">
                <X size={16} />
              </button>
            </div>

            {error && <div className="text-xs text-red-600 bg-red-50 p-2">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Fragrance Enthusiast"
                    className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Company (Optional)
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Quote / Feedback *
                </label>
                <textarea
                  rows={3}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Rating (1-5)
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 text-xs bg-white focus:outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2 pt-5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="w-4 h-4 text-[var(--color-gold)]"
                    />
                    <span className="text-xs text-gray-700">Display on Homepage</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Client Photo
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  {image && (
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-200">
                      <img src={image} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                        title="Remove Avatar"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setMediaModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black text-xs font-medium rounded-xs transition-colors"
                  >
                    <ImageIcon size={13} />
                    <span>Choose from Media Library</span>
                  </button>
                  <label className="cursor-pointer px-3 py-1.5 bg-gray-100 text-xs text-gray-700 hover:bg-gray-200 inline-flex items-center gap-1.5 rounded-xs">
                    {uploading ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Upload size={13} />
                    )}
                    <span>{image ? "Change (Upload)" : "Upload Avatar"}</span>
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

              <div className="border-t border-gray-100 pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 text-xs text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(itemToDelete)}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Testimonial"
        message={`Are you sure you want to delete the testimonial from "${itemToDelete?.name}"?`}
        confirmText="Delete Testimonial"
        cancelText="Cancel"
        variant="danger"
        loading={isDeleting}
      />

      {/* Alert / Error Modal */}
      <AlertModal
        isOpen={alertState.isOpen}
        onClose={() => setAlertState((prev) => ({ ...prev, isOpen: false }))}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
      />

      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(item) => {
          if (item?.url) setImage(item.url);
        }}
        multiple={false}
        initialBucket="testimonial-images"
        title="Select Client Photo"
      />
    </div>
  );
}
