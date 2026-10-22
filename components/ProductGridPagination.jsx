"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const ITEMS_PER_PAGE = 24;

export default function ProductGridPagination({
  products = [],
  forceNewBadge = false,
  className = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 scroll-reveal-group",
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE) || 1;

  const paginatedProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <div className={className}>
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            forceNewBadge={forceNewBadge}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 pt-6">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={currentPage === 1}
            className="p-2 border border-[var(--color-border)] bg-white disabled:opacity-30 disabled:cursor-not-allowed rounded-xs"
            aria-label="Previous Page"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs text-gray-600 font-medium px-4">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
            disabled={currentPage === totalPages}
            className="p-2 border border-[var(--color-border)] bg-white disabled:opacity-30 disabled:cursor-not-allowed rounded-xs"
            aria-label="Next Page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </>
  );
}
