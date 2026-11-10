"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { getSearchProductsAction } from "@/app/actions/product.actions";
import ProductCard from "@/components/ProductCard";

export default function ProductSearchOverlay({ initialProducts = null, onClose }) {
  const [products, setProducts] = useState(initialProducts || []);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(initialProducts === null);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (initialProducts === null) {
      getSearchProductsAction()
        .then(setProducts)
        .catch(() => setError("We couldn't load the catalog. Please try again."))
        .finally(() => setLoading(false));
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [initialProducts, onClose]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return products;

    return products.filter((product) =>
      [
        product.name,
        product.sku,
        product.shortDescription,
        product.brand?.name,
        product.category?.name,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery))
    );
  }, [products, query]);

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      onClick={(event) => {
        if (event.target.closest("a")) onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="mx-auto flex h-full max-w-7xl flex-col overflow-hidden rounded-xl bg-[#f9fafb] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-7">
          <Search className="h-5 w-5 shrink-0 text-[#1f3c2a]" aria-hidden="true" />
          <label htmlFor="site-product-search" className="sr-only">
            Search all products
          </label>
          <input
            ref={inputRef}
            id="site-product-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search perfumes, brands, categories or SKU..."
            className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:text-base"
            type="search"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close product search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between px-4 py-4 sm:px-7">
          <p className="text-xs uppercase tracking-[0.18em] text-gray-500">
            {loading ? "Loading collection" : `${filteredProducts.length} products`}
          </p>
          {!loading && !error && (
            <Link
              href={query.trim() ? `/products?search=${encodeURIComponent(query.trim())}` : "/products"}
              onClick={onClose}
              className="text-xs font-semibold uppercase tracking-wider text-[#1f3c2a] hover:text-[var(--color-gold)]"
            >
              Open full catalog
            </Link>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-8 sm:px-7">
          {loading ? (
            <div
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5"
              aria-label="Loading products"
            >
              {Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-lg border border-gray-150 bg-white"
                >
                  <div className="skeleton-shimmer aspect-square w-full" />
                  <div className="space-y-2 p-3 sm:p-4">
                    <div className="skeleton-shimmer h-2.5 w-1/3 rounded" />
                    <div className="skeleton-shimmer h-4 w-4/5 rounded" />
                    <div className="skeleton-shimmer h-4 w-2/5 rounded" />
                    <div className="mt-3 border-t border-gray-100 pt-3">
                      <div className="skeleton-shimmer h-4 w-3/5 rounded" />
                      <div className="skeleton-shimmer mt-2 h-8 w-full rounded-md" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <p className="py-16 text-center text-sm text-red-600">{error}</p>
          ) : filteredProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-medium text-gray-900">No products found</p>
              <p className="mt-1 text-sm text-gray-500">Try a different name, brand, or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
