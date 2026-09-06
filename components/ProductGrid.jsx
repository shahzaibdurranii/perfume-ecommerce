"use client";

import { useState, useEffect, useMemo } from "react";
import { products as allProducts } from "@/data/products";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ChevronDown,
  Filter,
  X,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ProductCard = ({ product, priority }) => {
  return (
    <div className="luxury-card flex flex-col">
      <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
        <div className="relative w-full h-56">
          <Image
            src="/images/premium-perfumes.JPG"
            alt={`${product.items} by ${product.designer} — authentic perfume at Premium Perfume Store Karachi`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 50vw, 25vw"
            priority={priority}
          />
        </div>
        <div className="p-3.5 space-y-1 flex flex-col flex-1">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-gold)] font-medium">
            {product.designer}
          </span>
          <h3 className="text-sm font-medium text-[var(--color-text)] truncate mt-0.5">
            {product.items}
          </h3>
          <div className="flex-1" />
        </div>
      </Link>
    </div>
  );
};

export default function ProductGrid({ defaultCategory }) {
  const { initialProducts, title, description } = useMemo(() => {
    return {
      initialProducts: allProducts,
      title: "All Products",
      description: "Find your signature scent from our curated collection.",
    };
  }, []);

  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const allBrands = useMemo(
    () =>
      [...new Set(initialProducts.map((p) => p.designer))]
        .filter((brand) => typeof brand === "string" && brand.trim())
        .sort(),
    [initialProducts],
  );
  const allTypes = useMemo(
    () => [...new Set(initialProducts.map((p) => p.company))].sort(),
    [initialProducts],
  );

  useEffect(() => {
    let processedProducts = [...initialProducts];

    if (searchTerm) {
      processedProducts = processedProducts.filter(
        (p) =>
          p.items.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.designer.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (selectedBrands.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedBrands.includes(p.designer),
      );
    }

    if (selectedTypes.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedTypes.includes(p.company),
      );
    }

    switch (sortBy) {
      case "pack":
        processedProducts.sort((a, b) => a.pack.localeCompare(b.pack));
        break;
      default:
        processedProducts.sort((a, b) => a.items.localeCompare(b.items));
        break;
    }

    setFilteredProducts(processedProducts);
  }, [searchTerm, sortBy, selectedBrands, selectedTypes, initialProducts]);

  useEffect(() => {
    setFilteredProducts(initialProducts);
    handleClearFilters();
    setCurrentPage(1);
  }, [initialProducts]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleCheckboxChange = (filterType, value) => {
    const setters = { brands: setSelectedBrands, types: setSelectedTypes };
    setters[filterType]((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  const handleClearFilters = () => {
    setSelectedBrands([]);
    setSelectedTypes([]);
    setSearchTerm("");
  };

  const FilterSidebar = () => (
    <div className="flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold tracking-[0.15em] uppercase text-[var(--color-text)]">
          Filters
        </h2>
        <button
          onClick={handleClearFilters}
          className="text-xs text-[var(--color-gold)] hover:underline"
        >
          Clear All
        </button>
      </div>

      <div>
        <h3 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text-muted)] mb-3">
          Designer
        </h3>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
          {allBrands.map((brand) => (
            <label key={brand} className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleCheckboxChange("brands", brand)}
                className="rounded-none border-[var(--color-border)] text-[var(--color-gold)] focus:ring-[var(--color-gold)]"
              />
              <span className="text-[var(--color-text-secondary)]">
                {brand}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text-muted)] mb-3">
          Company
        </h3>
        <div className="space-y-2">
          {allTypes.map((type) => (
            <label key={type} className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => handleCheckboxChange("types", type)}
                className="rounded-none border-[var(--color-border)] text-[var(--color-gold)] focus:ring-[var(--color-gold)]"
              />
              <span className="text-[var(--color-text-secondary)]">{type}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-serif font-light text-[var(--color-text)]">
          {title}
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">{description}</p>
      </div>

      {/* Mobile Toolbar */}
      <div className="md:hidden flex gap-3 mb-4">
        <div className="relative flex-1">
          <input
            type="search"
            placeholder="Search perfumes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[var(--color-border)] bg-white text-sm focus:ring-1 focus:ring-[var(--color-gold)] focus:border-[var(--color-gold)]"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
        </div>
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="shrink-0 flex items-center gap-2 px-4 py-2.5 border border-[var(--color-border)] text-sm"
        >
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="hidden md:block md:col-span-1">
          <FilterSidebar />
        </aside>

        <main className="md:col-span-3">
          {/* Desktop Toolbar */}
          <div className="hidden md:flex justify-between items-center mb-6">
            <div className="relative w-1/2">
              <input
                type="search"
                placeholder="Search perfumes & brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[var(--color-border)] bg-white text-sm focus:ring-1 focus:ring-[var(--color-gold)] focus:border-[var(--color-gold)]"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none w-48 pl-4 pr-10 py-2.5 border border-[var(--color-border)] bg-white text-sm focus:ring-1 focus:ring-[var(--color-gold)]"
              >
                <option value="name">Sort by: Name</option>
                <option value="pack">Sort by: Pack</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)] pointer-events-none" />
            </div>
          </div>

          <div className="text-xs text-[var(--color-text-muted)] mb-4 tracking-wide">
            Showing {paginatedProducts.length} of {filteredProducts.length}{" "}
            products &middot; Page {currentPage} of {totalPages}
          </div>

          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {paginatedProducts.map((product, index) => (
                <ProductCard
                  key={product.srNo}
                  product={product}
                  priority={index < 8}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <LayoutGrid
                size={48}
                className="mx-auto text-[var(--color-border)] mb-4"
              />
              <h3 className="text-lg font-serif text-[var(--color-text)]">
                No Products Found
              </h3>
              <p className="text-[var(--color-text-muted)] mt-2 text-sm">
                Try adjusting your search or filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-4 btn-luxury btn-luxury-dark text-xs"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-10">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="p-2 border border-[var(--color-border)] disabled:opacity-30 hover:border-[var(--color-gold)] transition-colors"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="px-4 py-2 text-xs tracking-wider text-[var(--color-text-secondary)]">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="p-2 border border-[var(--color-border)] disabled:opacity-30 hover:border-[var(--color-gold)] transition-colors"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden
          ${mobileFilterOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setMobileFilterOpen(false)}
      />
      <div
        className={`fixed top-0 left-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 md:hidden
          ${mobileFilterOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-5 border-b border-[var(--color-border)]">
          <h2 className="text-sm font-semibold tracking-[0.15em] uppercase">
            Filters
          </h2>
          <X
            className="cursor-pointer text-[var(--color-text-muted)]"
            onClick={() => setMobileFilterOpen(false)}
          />
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <FilterSidebar />
        </div>
        <div className="border-t border-[var(--color-border)] p-4">
          <button
            onClick={() => setMobileFilterOpen(false)}
            className="w-full btn-luxury btn-luxury-dark"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
