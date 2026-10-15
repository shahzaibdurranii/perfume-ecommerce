"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Package, X } from "lucide-react";
import ProductGridPagination from "@/components/ProductGridPagination";

export default function NewArrivalsClient({ initialProducts = [], categories = [], brands = [] }) {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("search") || "";
  const catParam = searchParams.get("category") || "";

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState(catParam);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    if (queryParam) setSearchTerm(queryParam);
  }, [queryParam]);

  useEffect(() => {
    if (catParam) setSelectedCategory(catParam);
  }, [catParam]);

  // Compute category product counts for badge display
  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const p of initialProducts) {
      if (p.categoryId) {
        counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
      }
    }
    return counts;
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory) {
      list = list.filter((p) => p.categoryId === selectedCategory);
    }

    if (selectedBrand) {
      list = list.filter((p) => p.brandId === selectedBrand);
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q) ||
          p.shortDescription?.toLowerCase().includes(q) ||
          p.brand?.name?.toLowerCase().includes(q) ||
          p.category?.name?.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price_asc":
        list.sort((a, b) => Number(a.basePrice) - Number(b.basePrice));
        break;
      case "price_desc":
        list.sort((a, b) => Number(b.basePrice) - Number(a.basePrice));
        break;
      case "name_asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return list;
  }, [initialProducts, selectedCategory, selectedBrand, searchTerm, sortBy]);

  function resetFilters() {
    setSelectedCategory("");
    setSelectedBrand("");
    setSearchTerm("");
    setSortBy("newest");
  }

  const hasActiveFilters = Boolean(selectedCategory || selectedBrand || searchTerm.trim());

  return (
    <div className="space-y-6">
      {/* 1. Quick 1-Tap Category Filter Pills */}
      {categories.length > 0 && (
        <div className="overflow-x-auto scrollbar-none py-1">
          <div className="flex items-center gap-2 min-w-max pb-1">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("");
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer select-none ${
                selectedCategory === ""
                  ? "bg-[var(--color-charcoal)] text-[var(--color-gold)] border border-[var(--color-gold)] shadow-xs"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:text-gray-900"
              }`}
            >
              All Releases ({initialProducts.length})
            </button>

            {categories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(isSelected ? "" : cat.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer select-none flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-[var(--color-charcoal)] text-[var(--color-gold)] border border-[var(--color-gold)] shadow-xs"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:text-gray-900"
                  }`}
                >
                  <span>{cat.name}</span>
                  {count > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? "bg-[var(--color-gold)] text-black font-bold"
                          : "bg-gray-100 text-gray-500 font-mono"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Controls & Search Toolbar */}
      <div className="bg-white border border-[var(--color-border)] p-4 rounded-xs shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            placeholder="Search within new arrivals..."
            className="w-full pl-9 pr-8 py-2 border border-[var(--color-border)] text-xs focus:border-[var(--color-gold)] focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Brand Dropdown */}
          {brands.length > 0 && (
            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
              }}
              className="px-3 py-2 border border-[var(--color-border)] text-xs bg-white text-gray-700 focus:outline-none cursor-pointer"
            >
              <option value="">All Brands ({brands.length})</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          )}

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
            }}
            className="px-3 py-2 border border-[var(--color-border)] text-xs bg-white text-gray-700 focus:outline-none cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-[var(--color-border)] text-xs bg-white text-gray-700 focus:outline-none cursor-pointer"
          >
            <option value="newest">Newest Releases</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
          </select>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-2 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 border border-red-200 rounded-xs transition-colors cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 3. Results count summary */}
      <div className="flex items-center justify-between text-xs text-gray-500 px-1">
        <span>
          Showing <strong className="text-gray-900">{filteredProducts.length}</strong> new releases
        </span>
      </div>

      {/* 4. Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="luxury-card p-16 text-center space-y-3 bg-white border border-[var(--color-border)]">
          <Package className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
          <h3 className="text-base font-serif font-light text-gray-900">
            No matching new arrivals found
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {hasActiveFilters
              ? "No new products match your selected category, brand, or search filters."
              : "No newly added products are currently available. Check back soon for our latest drops!"}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 px-4 py-2 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs shadow-xs cursor-pointer"
            >
              Show All New Arrivals
            </button>
          )}
        </div>
      ) : (
        <ProductGridPagination
          key={filteredProducts.map((product) => product.id).join("-")}
          products={filteredProducts}
          forceNewBadge
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        />
      )}
    </div>
  );
}
