"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, Layers, Tag, ExternalLink } from "lucide-react";
import CategoryFormModal from "./CategoryFormModal";
import { deleteCategoryAction } from "@/app/actions/category.actions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function CategoriesClient({ initialCategories = [] }) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Modal states
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  function handleCreate() {
    setEditingCategory(null);
    setModalOpen(true);
  }

  function handleEdit(category) {
    setEditingCategory(category);
    setModalOpen(true);
  }

  function handleDeleteClick(category) {
    setCategoryToDelete(category);
  }

  async function handleConfirmDelete() {
    if (!categoryToDelete) return;
    setIsDeleting(true);
    setDeletingId(categoryToDelete.id);

    try {
      await deleteCategoryAction(categoryToDelete.id);
      setCategoryToDelete(null);
      router.refresh();
    } catch {
      setAlertState({
        isOpen: true,
        title: "Delete Failed",
        message: "Failed to delete category. Subcategories or products may need to be reassigned first.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-gray-900">
            Categories &amp; Attributes
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage your store hierarchy, parent categories, and configure dynamic product specifications.
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs shadow-xs"
        >
          <Plus size={15} />
          <span>New Category</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {initialCategories.length === 0 ? (
          <div className="text-center py-20 px-4">
            <Layers className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-gray-800">No categories created yet</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto mb-6">
              Categories drive your storefront navbar and group your products. Define custom attributes for each category.
            </p>
            <button
              onClick={handleCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--color-charcoal)] text-white text-xs font-medium uppercase tracking-wider hover:bg-[var(--color-gold)] transition-colors"
            >
              <Plus size={14} />
              <span>Create First Category</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Slug / Route</th>
                  <th className="px-5 py-3">Parent</th>
                  <th className="px-5 py-3">Configured Attributes</th>
                  <th className="px-5 py-3">Products</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {initialCategories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {cat.image ? (
                          <img
                            src={cat.image}
                            alt=""
                            className="w-8 h-8 rounded-xs object-cover border border-gray-200 shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-xs bg-gray-100 flex items-center justify-center text-gray-400 shrink-0">
                            <Layers size={14} />
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-gray-900">{cat.name}</span>
                            {cat.parent && (
                              <span className="px-1.5 py-0.2 bg-blue-50 text-blue-700 text-[9px] font-bold uppercase tracking-wider rounded-xs border border-blue-200">
                                Subcategory
                              </span>
                            )}
                            {cat.featured && (
                              <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[9px] font-bold uppercase tracking-wider rounded-xs border border-amber-300">
                                Featured
                              </span>
                            )}
                          </div>
                          {cat.description && (
                            <span className="text-[11px] text-gray-400 truncate max-w-xs block">
                              {cat.description}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[11px] text-gray-600">
                      <Link
                        href={`/categories/${cat.slug}`}
                        target="_blank"
                        className="hover:text-[var(--color-gold)] inline-flex items-center gap-1"
                      >
                        <span>/categories/{cat.slug}</span>
                        <ExternalLink size={11} />
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">
                      {cat.parent ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded-xs text-[11px] text-gray-700 font-medium">
                          <span>↳</span>
                          <span>{cat.parent.name}</span>
                        </span>
                      ) : (
                        <span className="text-gray-400 italic">Top Level</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      {cat.attributes?.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {cat.attributes.map((attr) => (
                            <span
                              key={attr.id}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-amber-50 border border-amber-200 text-amber-900 text-[10px] rounded-xs font-medium"
                              title={`Type: ${attr.type}, Options: ${attr.options?.map((o) => o.value).join(", ") || "None"}`}
                            >
                              <Tag size={10} />
                              <span>{attr.name}</span>
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">None</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-gray-700">
                      {cat._count?.products || 0}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                          cat.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {cat.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="p-1.5 text-gray-500 hover:text-[var(--color-gold)] hover:bg-gray-100 rounded-xs"
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(cat)}
                          disabled={deletingId === cat.id}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xs disabled:opacity-50"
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
        isOpen={Boolean(categoryToDelete)}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Category"
        message={`Are you sure you want to delete "${categoryToDelete?.name}"? Any subcategories or products assigned to this category will be safely detached.`}
        confirmText="Delete Category"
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

      {/* Modal for Create / Edit */}
      {modalOpen && (
        <CategoryFormModal
          key={editingCategory?.id || "new-category"}
          isOpen={modalOpen}
          category={editingCategory}
          parentCategories={initialCategories.filter((c) => !editingCategory || c.id !== editingCategory.id)}
          onClose={() => {
            setModalOpen(false);
            setEditingCategory(null);
          }}
          onSuccess={() => {
            setModalOpen(false);
            setEditingCategory(null);
            router.refresh();
          }}
        />
      )}
    </div>
  );
}
