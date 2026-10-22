"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Edit2,
  Copy,
  Trash2,
  ExternalLink,
  Package,
  Layers,
  AlertTriangle,
} from "lucide-react";
import { duplicateProductAction, deleteProductAction } from "@/app/actions/product.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function ProductsClient({ initialProducts = [], categories = [] }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [busyId, setBusyId] = useState(null);

  // Modal states
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const filteredProducts = initialProducts.filter((p) => {
    if (selectedCategory && p.categoryId !== selectedCategory) return false;
    if (selectedStatus && p.status !== selectedStatus) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchSku = p.sku?.toLowerCase().includes(q);
      if (!matchName && !matchSku) return false;
    }
    return true;
  });

  async function handleDuplicate(id) {
    setBusyId(id);
    try {
      const res = await duplicateProductAction(id);
      if (res.success) {
        router.refresh();
      } else {
        setAlertState({
          isOpen: true,
          title: "Duplication Failed",
          message: res.error || "Failed to duplicate product.",
          type: "error",
        });
      }
    } catch {
      setAlertState({
        isOpen: true,
        title: "Duplication Error",
        message: "An unexpected error occurred while duplicating product.",
        type: "error",
      });
    } finally {
      setBusyId(null);
    }
  }

  function handleDeleteClick(p) {
    setProductToDelete(p);
  }

  async function handleConfirmDelete() {
    if (!productToDelete) return;
    setIsDeleting(true);
    setBusyId(productToDelete.id);

    try {
      const res = await deleteProductAction(productToDelete.id);
      if (res.success) {
        setProductToDelete(null);
        router.refresh();
      } else {
        setAlertState({
          isOpen: true,
          title: "Delete Failed",
          message: res.error || "Could not delete product.",
          type: "error",
        });
      }
    } catch {
      setAlertState({
        isOpen: true,
        title: "Delete Error",
        message: "An error occurred while deleting the product.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-gray-900">
            Products Catalog
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage your fragrances, bottles, attars, packaging, and custom inventory.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs shadow-xs"
        >
          <Plus size={15} />
          <span>New Product</span>
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-gray-200 p-4 rounded-xs shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title or SKU..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 text-xs bg-white text-gray-700 focus:outline-none w-full md:w-48"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.parent ? `↳ ${c.parent.name} > ${c.name}` : c.name}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 text-xs bg-white text-gray-700 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 px-4">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-gray-800">No products found</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto mb-6">
              {searchTerm || selectedCategory || selectedStatus
                ? "Try adjusting your search or category filters."
                : "Your dynamic catalog starts fresh. Click below to add your first product."}
            </p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--color-charcoal)] text-white text-xs font-medium uppercase tracking-wider hover:bg-[var(--color-gold)] transition-colors"
            >
              <Plus size={14} />
              <span>Create Product</span>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Stock &amp; Status</th>
                  <th className="px-5 py-3">Variants</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((p) => {
                  const primaryImg = p.images?.find((img) => img.isPrimary) || p.images?.[0];
                  const isLowStock = p.stock <= (p.lowStockThreshold || 5) && p.stock > 0;
                  const isOutOfStock = p.stock <= 0;

                  return (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          {primaryImg ? (
                            <img
                              src={primaryImg.url}
                              alt=""
                              className="w-10 h-10 object-cover border border-gray-200 rounded-xs shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-100 flex items-center justify-center text-gray-400 rounded-xs shrink-0">
                              <Package size={16} />
                            </div>
                          )}
                          <div>
                            <span className="font-semibold text-gray-900 block truncate max-w-xs">
                              {p.name}
                            </span>
                            <span className="font-mono text-[11px] text-gray-400">
                              {p.sku || "No SKU"}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 text-gray-600">
                        {p.category ? (
                          <div>
                            {p.category.parent && (
                              <span className="text-[10px] text-gray-400 block font-light">
                                {p.category.parent.name} &rsaquo;
                              </span>
                            )}
                            <span className="font-medium text-gray-800">{p.category.name}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400 italic">Unassigned</span>
                        )}
                      </td>

                      <td className="px-5 py-3.5 font-semibold text-gray-900">
                        PKR {Number(p.basePrice).toLocaleString()}
                        {p.compareAtPrice && (
                          <span className="block text-[11px] text-gray-400 line-through font-normal">
                            PKR {Number(p.compareAtPrice).toLocaleString()}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-3.5">
                        {isOutOfStock ? (
                          <span className="inline-flex items-center gap-1 text-red-600 font-medium">
                            <span>Out of Stock</span>
                          </span>
                        ) : isLowStock ? (
                          <span className="inline-flex items-center gap-1 text-amber-600 font-medium">
                            <AlertTriangle size={12} />
                            <span>
                              {p.stock} {p.unitOfMeasure === "Gram" ? "g" : p.unitOfMeasure === "Kg" ? "Kg" : p.unitOfMeasure || "units"} (Low)
                            </span>
                          </span>
                        ) : (
                          <span className="text-gray-700 font-medium">
                            {p.stock} {p.unitOfMeasure === "Gram" ? "g" : p.unitOfMeasure === "Kg" ? "Kg" : p.unitOfMeasure === "Piece" ? "in stock" : `${p.unitOfMeasure?.toLowerCase() || "units"} in stock`}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-gray-600">
                        {p.variants?.length > 0 ? (
                          <span className="px-2 py-0.5 bg-gray-100 rounded-xs text-[11px] font-medium">
                            {p.variants.length} options
                          </span>
                        ) : (
                          <span className="text-gray-400 italic">Single</span>
                        )}
                      </td>

                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                            p.status === "PUBLISHED"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : p.status === "DRAFT"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/product/${p.slug}`}
                            target="_blank"
                            className="p-1.5 text-gray-400 hover:text-[var(--color-gold)] hover:bg-gray-100 rounded-xs"
                            title="View Public Storefront"
                          >
                            <ExternalLink size={14} />
                          </Link>

                          <Link
                            href={`/admin/products/${p.id}/edit`}
                            className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xs"
                            title="Edit Product"
                          >
                            <Edit2 size={14} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDuplicate(p.id)}
                            disabled={busyId === p.id}
                            className="p-1.5 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-xs"
                            title="Duplicate Product"
                          >
                            <Copy size={14} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteClick(p)}
                            disabled={busyId === p.id}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xs"
                            title="Delete / Archive"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(productToDelete)}
        onClose={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"? All associated options, variants, and stock rules will be permanently removed.`}
        confirmText="Delete Product"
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
