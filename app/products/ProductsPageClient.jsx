"use client";
 
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, Package } from "lucide-react";
import ProductCard from "@/components/ProductCard";

function generatePageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }
  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "...", current - 1, current, current + 1, "...", total];
}

export default function ProductsPageClient({ initialProducts = [], categories = [] }) {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("search") || "";
  const pageParam = parseInt(searchParams.get("page") || "1", 10);
  const initialPage = isNaN(pageParam) || pageParam < 1 ? 1 : pageParam;

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const [currentPage, setCurrentPage] = useState(initialPage);
  const itemsPerPage = 24;

  useEffect(() => {
    if (queryParam !== searchTerm) {
      setSearchTerm(queryParam);
    }
  }, [queryParam]);

  useEffect(() => {
    const p = parseInt(searchParams.get("page") || "1", 10);
    setCurrentPage(isNaN(p) || p < 1 ? 1 : p);
  }, [searchParams]);

  function getPageUrl(targetPage) {
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set("search", searchTerm.trim());
    if (selectedCategory) params.set("category", selectedCategory);
    if (sortBy && sortBy !== "newest") params.set("sort", sortBy);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `/products?${qs}` : "/products";
  }

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory) {
      const targetCat = categories.find((c) => c.id === selectedCategory);
      const childIds = targetCat?.children?.map((c) => c.id) || [];
      const matchIds = new Set([selectedCategory, ...childIds]);
      list = list.filter((p) => matchIds.has(p.categoryId));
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
  }, [initialProducts, selectedCategory, searchTerm, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginated = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-8">
      {/* Search and Category Filter Tabs */}
      <div className="bg-white border border-[var(--color-border)] p-4 rounded-xs shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by perfume name or SKU..."
            className="w-full pl-9 pr-3 py-2 border border-[var(--color-border)] text-xs focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 border border-[var(--color-border)] text-xs bg-white text-gray-700 focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.parent ? `↳ ${c.parent.name} > ${c.name}` : c.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-[var(--color-border)] text-xs bg-white text-gray-700 focus:outline-none"
          >
            <option value="newest">Newest Arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="name_asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {paginated.length === 0 ? (
        <div className="luxury-card p-20 text-center space-y-3">
          <Package className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
          <h3 className="text-base font-serif font-light text-gray-900">
            No products available
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {searchTerm || selectedCategory
              ? "Try adjusting your search query or category filter."
              : "Our new dynamic catalog is currently being populated. Check back shortly!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 scroll-reveal-group">
          {paginated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Crawlable SEO-Friendly Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-1.5 pt-8">
          {/* Previous Page */}
          {currentPage > 1 ? (
            <Link
              href={getPageUrl(currentPage - 1)}
              className="p-2 border border-[var(--color-border)] bg-white hover:border-[#1f3c2a] rounded-xs text-gray-700 transition-colors flex items-center justify-center"
              aria-label="Previous Page"
            >
              <ChevronLeft size={16} />
            </Link>
          ) : (
            <span
              className="p-2 border border-gray-200 bg-gray-50 opacity-40 rounded-xs text-gray-400 cursor-not-allowed flex items-center justify-center"
              aria-hidden="true"
            >
              <ChevronLeft size={16} />
            </span>
          )}

          {/* Numbered Page Links for Googlebot & Users */}
          <div className="flex items-center gap-1">
            {generatePageNumbers(currentPage, totalPages).map((p, idx) =>
              p === "..." ? (
                <span key={`ellipsis-${idx}`} className="px-2 py-1 text-xs text-gray-400">
                  ...
                </span>
              ) : (
                <Link
                  key={`page-${p}`}
                  href={getPageUrl(p)}
                  className={`min-w-[34px] h-8 flex items-center justify-center text-xs font-medium rounded-xs border transition-colors ${
                    p === currentPage
                      ? "bg-[#1f3c2a] border-[#1f3c2a] text-white font-semibold shadow-xs"
                      : "bg-white border-[var(--color-border)] text-gray-700 hover:border-[#1f3c2a]"
                  }`}
                  aria-current={p === currentPage ? "page" : undefined}
                >
                  {p}
                </Link>
              )
            )}
          </div>

          {/* Next Page */}
          {currentPage < totalPages ? (
            <Link
              href={getPageUrl(currentPage + 1)}
              className="p-2 border border-[var(--color-border)] bg-white hover:border-[#1f3c2a] rounded-xs text-gray-700 transition-colors flex items-center justify-center"
              aria-label="Next Page"
            >
              <ChevronRight size={16} />
            </Link>
          ) : (
            <span
              className="p-2 border border-gray-200 bg-gray-50 opacity-40 rounded-xs text-gray-400 cursor-not-allowed flex items-center justify-center"
              aria-hidden="true"
            >
              <ChevronRight size={16} />
            </span>
          )}
        </div>
      )}
    </div>
  );
}
