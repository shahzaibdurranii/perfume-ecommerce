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
} from "lucide-react";

// --- Mini Star Rating Component (No changes) ---
const MiniStarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? "fill-black text-black" : "text-gray-300"}
      />
    ))}
    <span className="text-xs text-gray-500 ml-1">({rating.toFixed(1)})</span>
  </div>
);

// --- Product Card Component (UPDATED) ---
const ProductCard = ({ product, priority }) => {
  // --- 2. GET addToCart AND ADD STATE ---
  const { toggleFavorite, isItemFavorite, addToCart } = useShop();
  const [addedToCart, setAddedToCart] = useState(false);
  const isFavorited = isItemFavorite(product.id);

  // --- 3. ADD HANDLER FUNCTION ---
  const handleAddToCart = (e) => {
    // Stop the <Link> from navigating
    e.preventDefault();
    e.stopPropagation();

    // Add product with default size (first in array) and quantity 1
    const defaultSize = product.size[0];
    addToCart(product, defaultSize, 1);

    // Show confirmation
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const getStockBadge = () => {
    if (product.stock === 0) {
      return (
        <span className="absolute top-2 left-2 bg-gray-600 text-white text-xs font-medium px-2 py-0.5 rounded-sm z-10">
          Out of Stock
        </span>
      );
    }
    if (product.stock < 10) {
      return (
        <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-medium px-2 py-0.5 rounded-sm z-10">
          Low Stock
        </span>
      );
    }
    return null;
  };

  return (
    <div className="relative bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <button
        onClick={() => toggleFavorite(product.id)}
        className="absolute top-3 right-3 z-10"
        aria-label="Toggle favorite"
      >
        <Heart
          size={22}
          className={`transition ${
            isFavorited
              ? "fill-red-500 text-red-500"
              : "text-gray-400 hover:text-gray-600"
          }`}
        />
      </button>

      {getStockBadge()}

      <Link href={`/product/${product.id}`} className="flex flex-col flex-1">
        <div className="relative w-full h-56">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="rounded-t-xl object-cover"
            sizes="(max-width: 1024px) 50vw, 25vw"
            priority={priority}
          />
        </div>
        
        {/* --- 4. UPDATE JSX --- */}
        <div className="p-3 space-y-1.5 flex flex-col flex-1">
          <span className="text-xs uppercase font-medium text-gray-500">{product.brand}</span>
          <h3 className="font-semibold text-gray-900 truncate mt-0.5">
            {product.name}
          </h3>
          <MiniStarRating rating={product.rating} />
          <p className="text-lg font-semibold text-black pt-1">
            PKR {product.price.toFixed(2)}
          </p>

          {/* This spacer pushes the button to the bottom */}
          <div className="flex-1"></div> 

          {/* --- THIS IS THE NEW BUTTON --- */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || addedToCart}
            className={`mt-2.5 w-full flex items-center justify-center text-sm font-medium py-2 px-3 rounded-md transition-colors duration-200
              ${product.stock === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : addedToCart
                ? "bg-green-600 text-white"
                : "bg-black text-white hover:bg-gray-800"
              }
            `}
            aria-label={product.stock === 0 ? "Out of stock" : "Add to cart"}
          >
            {product.stock === 0 ? (
              "Out of Stock"
            ) : addedToCart ? (
              <>
                <Check size={16} className="mr-1.5" /> Added!
              </>
            ) : (
              "Add to Cart"
            )}
          </button>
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
    let title = "All Products";
    let description = "Find your signature scent from our curated collection.";
    let initialProducts = allProducts;
    
    if (defaultCategory === "men") {
      title = "Men's Perfumes";
      description = "Explore bold and refined fragrances designed for men.";
      initialProducts = allProducts.filter(p => p.category === "men");
    } else if (defaultCategory === "women") {
      title = "Women's Perfumes";
      description = "Discover elegant and captivating scents for women.";
      initialProducts = allProducts.filter(p => p.category === "women");
    } else if (defaultCategory === "unisex") {
      title = "Unisex Perfumes";
      description = "Browse scents crafted for everyone, beyond boundaries.";
      initialProducts = allProducts.filter(p => p.category === "unisex");
    }
    return { initialProducts, title, description };
  }, [defaultCategory]); // The dependency array

  // --- END OF FIX ---


  // --- State Variables ---
  const [filteredProducts, setFilteredProducts] =useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // --- Memoized Filter Options (based on initialProducts) ---
  const allCategories = useMemo(
    () => [...new Set(initialProducts.map((p) => p.category))],
    [initialProducts]
  );
  const allBrands = useMemo(
    () => [...new Set(initialProducts.map((p) => p.brand))].sort(),
    [initialProducts]
  );
  const allSizes = useMemo(
    () => [...new Set(initialProducts.flatMap((p) => p.size))].sort(),
    [initialProducts]
  );
  const allTypes = useMemo(
    () => [...new Set(initialProducts.map((p) => p.type))].sort(),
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
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Filter by Category (Only if no defaultCategory is set)
    if (!defaultCategory && selectedCategories.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    // 3. Filter by Brand
    if (selectedBrands.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedBrands.includes(p.brand)
      );
    }
    
    // (Other filters...)
    if (selectedSizes.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedSizes.some((size) => p.size.includes(size))
      );
    }
    if (selectedTypes.length > 0) {
      processedProducts = processedProducts.filter((p) =>
        selectedTypes.includes(p.type)
      );
    }

    // 6. Sort
    switch (sortBy) {
      case "price-asc":
        processedProducts.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        processedProducts.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        processedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        processedProducts.sort((a, b) => b.rating - a.rating);
        break;
    }

    setFilteredProducts(processedProducts);
  }, [
    searchTerm,
    sortBy,
    selectedCategories,
    selectedBrands,
    selectedSizes,
    selectedTypes,
    initialProducts, 
    defaultCategory
  ]);

  // This second useEffect is needed to RESET the filters when the category changes
  useEffect(() => {
    setFilteredProducts(initialProducts);
    handleClearFilters();
  }, [initialProducts]);


  // --- Helper Functions ---
  const handleCheckboxChange = (filterType, value) => {
    const setters = {
      categories: setSelectedCategories,
      brands: setSelectedBrands,
      sizes: setSelectedSizes,
      types: setSelectedTypes,
    };
    setters[filterType]((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedSizes([]);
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

      {/* Categories (Only show if this is the "All Products" page) */}
      {!defaultCategory && (
        <div>
          <h3 className="font-semibold mb-3">Category</h3>
          <div className="space-y-2">
            {allCategories.map((category) => (
              <label key={category} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCheckboxChange("categories", category)}
                  className="rounded text-black focus:ring-black"
                />
                <span className="capitalize">{category}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Other Filters (Brand, Size, Type) */}
      <div>
        <h3 className="font-semibold mb-3">Brand</h3>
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
        <h3 className="font-semibold mb-3">Size</h3>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => handleCheckboxChange("sizes", size)}
              className={`py-1 px-3 border rounded-sm text-sm
                ${
                  selectedSizes.includes(size)
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-300"
                }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-3">Scent Type</h3>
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
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-sm"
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
                <option value="rating">Sort by: Popularity</option>
                <option value="price-asc">Sort by: Price (Low-High)</option>
                <option value="price-desc">Sort by: Price (High-Low)</option>
                <option value="name-asc">Sort by: Name (A-Z)</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>
          
          {/* Results Count */}
          <div className="text-sm text-gray-600 mb-4">
            Showing {filteredProducts.length} of {initialProducts.length} products
          </div>

          {/* Product Grid (WITH 2/4 COLUMN LAYOUT) */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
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