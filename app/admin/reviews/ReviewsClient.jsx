"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Check, X, Trash2, MessageSquare } from "lucide-react";
import { updateReviewStatusAction, deleteReviewAction } from "@/app/actions/review.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function ReviewsClient({ initialReviews = [] }) {
  const router = useRouter();
  const [filter, setFilter] = useState("ALL");
  const [busyId, setBusyId] = useState(null);

  // Modal states
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const filtered = initialReviews.filter((r) => {
    if (filter === "ALL") return true;
    return r.status === filter;
  });

  async function handleStatus(id, status) {
    setBusyId(id);
    try {
      await updateReviewStatusAction(id, status);
      router.refresh();
    } catch {
      setAlertState({
        isOpen: true,
        title: "Status Update Failed",
        message: "Failed to update review status. Please try again.",
        type: "error",
      });
    } finally {
      setBusyId(null);
    }
  }

  function handleDeleteClick(rev) {
    setReviewToDelete(rev);
  }

  async function handleConfirmDelete() {
    if (!reviewToDelete) return;
    setIsDeleting(true);
    setBusyId(reviewToDelete.id);

    try {
      await deleteReviewAction(reviewToDelete.id);
      setReviewToDelete(null);
      router.refresh();
    } catch {
      setAlertState({
        isOpen: true,
        title: "Delete Failed",
        message: "Failed to delete review permanently.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-serif font-semibold text-gray-900">
          Customer Reviews Moderation
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Approve or reject customer product reviews before they appear publicly.
        </p>
      </div>

      <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
        {["ALL", "PENDING", "APPROVED", "REJECTED"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-colors ${
              filter === tab
                ? "bg-[var(--color-charcoal)] text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-20 px-4">
            <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-gray-800">No reviews found</p>
            <p className="text-xs text-gray-400 mt-1">
              Customer reviews submitted on product pages will appear here for moderation.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">Rating</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Comment</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((rev) => (
                  <tr key={rev.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-gray-900">
                      {rev.product?.name || "Product"}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            fill={i < rev.rating ? "currentColor" : "none"}
                            className={i < rev.rating ? "text-amber-500" : "text-gray-300"}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-gray-900 block">{rev.customerName}</span>
                      <span className="text-[10px] text-gray-400">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 max-w-sm">
                      {rev.title && <span className="font-medium text-gray-800 block mb-0.5">{rev.title}</span>}
                      <p className="text-gray-600 line-clamp-2">{rev.comment}</p>
                      {(() => {
                        let imgs = [];
                        try {
                          if (rev.images) {
                            imgs = typeof rev.images === "string" ? JSON.parse(rev.images) : rev.images;
                          }
                        } catch {
                          imgs = [];
                        }
                        if (!imgs || !Array.isArray(imgs) || imgs.length === 0) return null;
                        return (
                          <div className="flex items-center gap-1.5 mt-2 overflow-x-auto">
                            {imgs.map((url, i) => (
                              <a
                                key={i}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Click to open full photo"
                                className="relative w-9 h-9 rounded-xs border border-gray-200 overflow-hidden shrink-0 hover:ring-1 hover:ring-[var(--color-charcoal)] transition-all inline-block"
                              >
                                <img src={url} alt={`Review photo ${i + 1}`} className="w-full h-full object-cover" />
                              </a>
                            ))}
                          </div>
                        );
                      })()}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          rev.status === "APPROVED"
                            ? "bg-emerald-50 text-emerald-700"
                            : rev.status === "REJECTED"
                            ? "bg-red-50 text-red-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {rev.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {rev.status !== "APPROVED" && (
                          <button
                            onClick={() => handleStatus(rev.id, "APPROVED")}
                            disabled={busyId === rev.id}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded-xs"
                            title="Approve Review"
                          >
                            <Check size={15} />
                          </button>
                        )}
                        {rev.status !== "REJECTED" && (
                          <button
                            onClick={() => handleStatus(rev.id, "REJECTED")}
                            disabled={busyId === rev.id}
                            className="p-1 text-amber-600 hover:bg-amber-50 rounded-xs"
                            title="Reject Review"
                          >
                            <X size={15} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteClick(rev)}
                          disabled={busyId === rev.id}
                          className="p-1 text-red-500 hover:bg-red-50 rounded-xs"
                          title="Delete"
                        >
                          <Trash2 size={15} />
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

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(reviewToDelete)}
        onClose={() => setReviewToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Customer Review"
        message={`Are you sure you want to permanently delete this review by "${reviewToDelete?.customerName}"? This action cannot be undone.`}
        confirmText="Delete Review"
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
    </div>
  );
}
