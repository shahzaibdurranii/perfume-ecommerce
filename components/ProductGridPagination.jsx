"use client";

import { useState, useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const ITEMS_PER_PAGE = 24;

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

export default function ProductGridPagination({
  products = [],
  forceNewBadge = false,
  className = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 scroll-reveal-group",
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE) || 1;
  const pageQuery = parseInt(searchParams?.get("page") || "1", 10);
  const initialPage = isNaN(pageQuery) || pageQuery < 1 ? 1 : Math.min(pageQuery, totalPages);

  const [currentPage, setCurrentPage] = useState(initialPage);

  useEffect(() => {
    const p = parseInt(searchParams?.get("page") || "1", 10);
    const valid = isNaN(p) || p < 1 ? 1 : Math.min(p, totalPages);
    setCurrentPage(valid);
  }, [searchParams, totalPages]);

  const paginatedProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  function getPageUrl(targetPage) {
    const params = new URLSearchParams(searchParams ? searchParams.toString() : "");
    if (targetPage > 1) {
      params.set("page", String(targetPage));
    } else {
      params.delete("page");
    }
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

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
        <div className="flex flex-wrap justify-center items-center gap-1.5 pt-8">
          {/* Previous Page Link */}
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

          {/* Next Page Link */}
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
    </>
  );
}
