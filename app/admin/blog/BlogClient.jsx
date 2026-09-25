"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, FileText, ExternalLink } from "lucide-react";
import { deleteBlogPostAction } from "@/app/actions/blog.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function BlogClient({ initialPosts = [] }) {
  const router = useRouter();

  // Modal states
  const [postToDelete, setPostToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  function handleDeleteClick(post) {
    setPostToDelete(post);
  }

  async function handleConfirmDelete() {
    if (!postToDelete) return;
    setIsDeleting(true);

    try {
      await deleteBlogPostAction(postToDelete.id);
      setPostToDelete(null);
      router.refresh();
    } catch {
      setAlertState({
        isOpen: true,
        title: "Delete Failed",
        message: "Failed to delete blog article. Please try again.",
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
            Blog &amp; Fragrance Guides
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Publish educational articles, buyer guides, and perfume notes breakdown to drive organic SEO.
          </p>
        </div>

        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs shadow-xs"
        >
          <Plus size={15} />
          <span>New Article</span>
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {initialPosts.length === 0 ? (
          <div className="text-center py-20 px-4">
            <FileText className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-gray-800">No blog articles yet</p>
            <p className="text-xs text-gray-400 mt-1 mb-4">
              Write educational content to engage fragrance enthusiasts and boost SEO.
            </p>
            <Link
              href="/admin/blog/new"
              className="inline-flex items-center gap-1 px-4 py-2 bg-[var(--color-charcoal)] text-white text-xs font-medium uppercase tracking-wider"
            >
              <Plus size={14} />
              <span>Write First Post</span>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3">Title</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Published</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {initialPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {post.featuredImage && (
                          <img
                            src={post.featuredImage}
                            alt=""
                            className="w-12 h-8 object-cover rounded-xs border border-gray-200"
                          />
                        )}
                        <div>
                          <span className="font-semibold text-gray-900 block truncate max-w-sm">
                            {post.title}
                          </span>
                          <span className="font-mono text-[11px] text-gray-400">
                            /blog/{post.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">{post.category}</td>
                    <td className="px-5 py-3.5 text-gray-400 text-[11px]">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : "Draft"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          post.status === "PUBLISHED"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="p-1.5 text-gray-400 hover:text-[var(--color-gold)]"
                          title="View on Storefront"
                        >
                          <ExternalLink size={14} />
                        </Link>
                        <Link
                          href={`/admin/blog/${post.id}/edit`}
                          className="p-1.5 text-gray-500 hover:text-gray-900"
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </Link>
                        <button
                          onClick={() => handleDeleteClick(post)}
                          className="p-1.5 text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={14} />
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
        isOpen={Boolean(postToDelete)}
        onClose={() => setPostToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Blog Article"
        message={`Are you sure you want to permanently delete "${postToDelete?.title}"? This cannot be undone.`}
        confirmText="Delete Article"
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
