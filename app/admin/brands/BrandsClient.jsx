"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Tag,
  ExternalLink,
  Search,
  Star,
  CheckCircle2,
  XCircle,
  Package,
} from "lucide-react";
import BrandFormModal from "./BrandFormModal";
import { deleteBrandAction } from "@/app/actions/brand.actions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function BrandsClient({ initialBrands = [] }) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [brandToDelete, setBrandToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const filteredBrands = useMemo(() => {
    if (!searchTerm.trim()) return initialBrands;
    const q = searchTerm.toLowerCase();
    return initialBrands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.slug.toLowerCase().includes(q) ||
        (b.description && b.description.toLowerCase().includes(q))
    );
  }, [initialBrands, searchTerm]);

  // Statistics
  const totalBrands = initialBrands.length;
  const activeBrands = initialBrands.filter((b) => b.isActive).length;
  const featuredBrands = initialBrands.filter((b) => b.featured).length;
  const totalProducts = initialBrands.reduce((acc, b) => acc + (b._count?.products || 0), 0);

  function handleCreate() {
    setEditingBrand(null);
    setModalOpen(true);
  }

  function handleEdit(brand) {
    setEditingBrand(brand);
    setModalOpen(true);
  }

  function handleDeleteClick(brand) {
    setBrandToDelete(brand);
  }

  async function handleConfirmDelete() {
    if (!brandToDelete) return;
    setIsDeleting(true);

    try {
      const res = await deleteBrandAction(brandToDelete.id);
      if (res.success) {
        setBrandToDelete(null);
        router.refresh();
      } else {
        setAlertState({
          isOpen: true,
          title: "Delete Failed",
          message: res.error || "Failed to delete brand.",
          type: "error",
        });
      }
    } catch (err) {
      setAlertState({
        isOpen: true,
        title: "Delete Failed",
        message: err?.message || "An unexpected error occurred while deleting the brand.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-gray-900">
            Fragrance Brands &amp; Designers
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage perfume houses, designer labels, logos, and assign products to power the &ldquo;Shop by Brand&rdquo; showcase.
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="btn-luxury btn-luxury-dark text-xs flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          <span>Add New Brand</span>
        </button>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 p-4 rounded-xs">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
            Total Brands
          </span>
          <p className="text-2xl font-serif font-semibold text-gray-900 mt-1">
            {totalBrands}
          </p>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xs">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
            Active Brands
          </span>
          <p className="text-2xl font-serif font-semibold text-emerald-600 mt-1">
            {activeBrands}
          </p>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xs">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
            Featured on Homepage
          </span>
          <p className="text-2xl font-serif font-semibold text-[var(--color-gold)] mt-1">
            {featuredBrands}
          </p>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xs">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
            Total Products Linked
          </span>
          <p className="text-2xl font-serif font-semibold text-gray-900 mt-1">
            {totalProducts}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 border border-gray-200 rounded-xs flex items-center gap-3">
        <Search size={16} className="text-gray-400 shrink-0" />
        <input
          type="search"
          placeholder="Search brands by name, slug, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full text-xs outline-none bg-transparent"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="text-xs text-gray-400 hover:text-gray-600"
          >
            Clear
          </button>
        )}
      </div>

      {/* Brands Table */}
      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {filteredBrands.length === 0 ? (
          <div className="text-center py-16 px-4">
            <Tag size={40} className="mx-auto text-gray-300 mb-3" />
            <h3 className="text-sm font-semibold text-gray-900">
              {searchTerm ? "No matching brands found" : "No brands created yet"}
            </h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              {searchTerm
                ? "Try adjusting your search query."
                : "Create your first brand (e.g. Dior, Tom Ford, Creed) to assign products and display on the homepage."}
            </p>
            {!searchTerm && (
              <button
                onClick={handleCreate}
                className="mt-4 btn-luxury btn-luxury-dark text-xs inline-flex items-center gap-2"
              >
                <Plus size={14} />
                <span>Add Brand</span>
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-200">
                <tr>
                  <th className="px-5 py-3">Brand</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Products</th>
                  <th className="px-4 py-3">Featured</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredBrands.map((brand) => (
                  <tr key={brand.id} className="hover:bg-gray-50/60 transition-colors">
                    {/* Brand Info & Logo */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xs border border-gray-200 bg-gray-50 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                          {brand.logo ? (
                            <img
                              src={brand.logo}
                              alt={brand.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          ) : (
                            <span className="font-serif font-bold text-gray-400 text-sm uppercase">
                              {brand.name.slice(0, 2)}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">
                            {brand.name}
                          </h4>
                          {brand.description && (
                            <p className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                              {brand.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Slug */}
                    <td className="px-4 py-3.5 font-mono text-[11px] text-gray-500">
                      /brands/{brand.slug}
                    </td>

                    {/* Products Count */}
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-800 rounded-2xs font-medium text-[11px]">
                        <Package size={11} className="text-gray-400" />
                        {brand._count?.products || 0}
                      </span>
                    </td>

                    {/* Featured */}
                    <td className="px-4 py-3.5">
                      {brand.featured ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--color-gold)] font-medium bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-2xs">
                          <Star size={11} className="fill-[var(--color-gold)] text-[var(--color-gold)]" />
                          Featured
                        </span>
                      ) : (
                        <span className="text-gray-300 text-xs">—</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      {brand.isActive ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                          <CheckCircle2 size={12} className="text-emerald-500" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 font-medium">
                          <XCircle size={12} className="text-gray-400" />
                          Inactive
                        </span>
                      )}
                    </td>

                    {/* Sort Order */}
                    <td className="px-4 py-3.5 text-gray-500 font-mono">
                      {brand.sortOrder ?? 0}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/brands/${brand.slug}`}
                          target="_blank"
                          className="p-1 text-gray-400 hover:text-gray-700"
                          title="View on Storefront"
                        >
                          <ExternalLink size={14} />
                        </Link>
                        <button
                          onClick={() => handleEdit(brand)}
                          className="p-1 text-gray-500 hover:text-gray-900"
                          title="Edit Brand"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(brand)}
                          className="p-1 text-gray-400 hover:text-red-600"
                          title="Delete Brand"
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

      {/* Brand Form Modal */}
      {modalOpen && (
        <BrandFormModal
          key={editingBrand?.id || "new-brand"}
          brand={editingBrand}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSuccess={() => {
            router.refresh();
          }}
        />
      )}

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={Boolean(brandToDelete)}
        title="Delete Brand"
        message={`Are you sure you want to delete "${brandToDelete?.name}"? Any linked products will have their brand unassigned.`}
        confirmText="Delete Brand"
        cancelText="Cancel"
        isDestructive={true}
        loading={isDeleting}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setBrandToDelete(null)}
        onCancel={() => setBrandToDelete(null)}
      />

      {/* Alert Modal */}
      <AlertModal
        isOpen={alertState.isOpen}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
        onClose={() => setAlertState({ ...alertState, isOpen: false })}
      />
    </div>
  );
}
