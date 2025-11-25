"use client";

import { useState, useEffect, useMemo } from "react"; // useState is already here
import { products as allProducts } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  Search,
  ChevronDown,
  Filter,
  X,
  LayoutGrid,
  Star,
  Check, // --- 1. IMPORT CHECK ICON ---
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// --- Product Card Component (UPDATED) ---
const ProductCard = ({ product, priority }) => {
  return (
    <div className="relative bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <Link href={`/product/${product.srNo}`} className="flex flex-col flex-1">
        <div className="relative w-full h-56">
          <Image
            src="/images/mens.jpg"
            alt={product.items}
            fill
            className="rounded-t-xl object-cover"
            sizes="(max-width: 1024px) 50vw, 25vw"
            priority={priority}
          />
        </div>
        
        <div className="p-3 space-y-1.5 flex flex-col flex-1">
          <span className="text-xs uppercase font-medium text-gray-500">{product.designer}</span>
          <h3 className="font-semibold text-gray-900 truncate mt-0.5">
            {product.items}
          </h3>

          {/* This spacer pushes the button to the bottom */}
          <div className="flex-1"></div> 
        </div>
      </Link>
    </div>
  );
};

// --- Main Product Grid Component (No changes below this line) ---
export default function ProductGrid({ defaultCategory }) {
  // --- THIS IS THE FIX ---
  // We wrap the calculation in useMemo.
  // This code now only runs when `defaultCategory` changes.
  // `initialProducts`, `title`, and `description` are now stable.
  const { initialProducts, title, description } = useMemo(() => {
    return { initialProducts: allProducts, title: "All Products", description: "Find your signature scent from our curated collection." };
  }, []); // The dependency array

  // --- END OF FIX ---


  // --- State Variables ---
  const [filteredProducts, setFilteredProducts] =useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // --- Memoized Filter Options (based on initialProducts) ---
  const allCategories = useMemo(
    () => [],
    [initialProducts]
  );
  const allBrands = useMemo(
    () => [...new Set(initialProducts.map((p) => p.designer))].sort(),
    [initialProducts]
  );
  const allSizes = useMemo(
    () => [],
    [initialProducts]
  );
  const allTypes = useMemo(
    () => [...new Set(initialProducts.map((p) => p.company))].sort(),
    [initialProducts]
  );

  // --- Filter & Sort Logic ---
  // This useEffect is now safe. It only runs when its dependencies
  // (like `searchTerm` or the stable `initialProducts`) change.
  useEffect(() => {
    let processedProducts = [...initialProducts];

    // 1. Search
    if (searchTerm) {
      processedProducts = processedProducts.filter(
        (p) =>
          p.items.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.designer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 3. Filter by Brand
    if (selectedBrands.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedBrands.includes(p.designer)
      );
    }
    
    // Filter by Company
    if (selectedTypes.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedTypes.includes(p.company)
      );
    }

    // 6. Sort
    switch (sortBy) {
      case "pack":
        processedProducts.sort((a, b) => a.pack.localeCompare(b.pack));
        break;
      default:
        processedProducts.sort((a, b) => a.items.localeCompare(b.items));
        break;
    }

    setFilteredProducts(processedProducts);
  }, [
    searchTerm,
    sortBy,
    selectedBrands,
    selectedTypes,
    initialProducts
  ]);

  // This second useEffect is needed to RESET the filters when the category changes
  useEffect(() => {
    setFilteredProducts(initialProducts);
    handleClearFilters();
    setCurrentPage(1);
  }, [initialProducts]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // --- Pagination Handlers ---
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };


  // --- Helper Functions ---
  const handleCheckboxChange = (filterType, value) => {
    const setters = {
      brands: setSelectedBrands,
      types: setSelectedTypes,
    };
    setters[filterType]((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleClearFilters = () => {
    setSelectedBrands([]);
    setSelectedTypes([]);
    setSearchTerm("");
  };

  // --- Filter Sidebar Component ---
  const FilterSidebar = () => (
    <div className="flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Filters</h2>
        <button
          onClick={handleClearFilters}
          className="text-sm text-gray-500 hover:text-black"
        >
          Clear All
        </button>
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-semibold mb-3">Designer</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
          {allBrands.map((brand) => (
            <label key={brand} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleCheckboxChange("brands", brand)}
                className="rounded text-black focus:ring-black"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-3">Company</h3>
        <div className="space-y-2">
          {allTypes.map((type) => (
            <label key={type} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => handleCheckboxChange("types", type)}
                className="rounded text-black focus:ring-black"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      {/* === HEADER (Now uses dynamic title/description) === */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-light text-black">
          {title}
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          {description}
        </p>
      </div>

      {/* === MOBILE TOOLBAR === */}
      <div className="md:hidden flex gap-4 mb-4">
        <div className="relative flex-1">
          <input
            type="search"
            placeholder="Search perfumes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-black"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="shrink-0 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-sm"
        >
          <Filter size={18} />
          <span>Filters</span>
        </button>
      </div>

      {/* === MAIN CONTENT (Sidebar + Grid) === */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* --- 1. DESKTOP SIDEBAR --- */}
        <aside className="hidden md:block md:col-span-1">
          <FilterSidebar />
        </aside>

        {/* --- 2. MAIN PRODUCT GRID --- */}
        <main className="md:col-span-3">
          {/* Desktop Toolbar */}
          <div className="hidden md:flex justify-between items-center mb-6">
            <div className="relative w-1/2">
              <input
                type="search"
                placeholder="Search perfumes & brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-black"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none w-48 pl-4 pr-10 py-2 border border-gray-300 rounded-sm bg-white focus:ring-1 focus:ring-black"
              >
                <option value="name">Sort by: Name</option>
                <option value="pack">Sort by: Pack</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>
          
          {/* Results Count */}
          <div className="text-sm text-gray-600 mb-4">
            Showing {paginatedProducts.length} of {filteredProducts.length} products (Page {currentPage} of {totalPages})
          </div>

          {/* Product Grid (WITH 2/4 COLUMN LAYOUT) */}
          {paginatedProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {paginatedProducts.map((product, index) => (
                <ProductCard
                  key={product.srNo}
                  product={product}
                  priority={index < 8}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <LayoutGrid size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold">No Products Found</h3>
              <p className="text-gray-500 mt-2">
                Try adjusting your search or filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-4 bg-black text-white px-6 py-2 rounded-sm text-sm"
              >
                Clear All Filters
              </button>
            </div>
          )}
          
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronLeft size={16} />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-2 border rounded-sm text-sm ${
                    currentPage === page
                      ? "bg-black text-white border-black"
                      : "border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* === MOBILE FILTER DRAWER === */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden
          ${mobileFilterOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
        onClick={() => setMobileFilterOpen(false)}
      />
      <div
        className={`fixed top-0 left-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 md:hidden
          ${mobileFilterOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold tracking-wide">Filters</h2>
          <X
            className="cursor-pointer"
            onClick={() => setMobileFilterOpen(false)}
          />
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <FilterSidebar />
        </div>
        <div className="border-t p-4">
          <button
            onClick={() => setMobileFilterOpen(false)}
            className="w-full bg-black text-white py-3 rounded-sm hover:bg-gray-800 transition uppercase tracking-wider"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}