"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  Layers,
  Award,
  ArrowRight,
  Package,
  Building2,
  Tag,
  ChevronRight,
} from "lucide-react";

export default function DirectoryClient({
  categories = [],
  brands = [],
  products = [],
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // Filter products by search and category
  const filteredProducts = useMemo(() => {
    let list = products;

    if (selectedCategory !== "ALL") {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brandName.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
      );
    }

    return list;
  }, [products, selectedCategory, searchTerm]);

  // Group filtered products alphabetically
  const groupedProducts = useMemo(() => {
    const groups = {};
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    alphabet.forEach((letter) => {
      groups[letter] = [];
    });
    groups["#"] = [];

    filteredProducts.forEach((p) => {
      const firstChar = (p.name || "").trim().charAt(0).toUpperCase();
      if (/[A-Z]/.test(firstChar)) {
        groups[firstChar].push(p);
      } else {
        groups["#"].push(p);
      }
    });

    return groups;
  }, [filteredProducts]);

  const activeLetters = useMemo(() => {
    const letters = [];
    if (groupedProducts["#"]?.length > 0) letters.push("#");
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((l) => {
      if (groupedProducts[l]?.length > 0) letters.push(l);
    });
    return letters;
  }, [groupedProducts]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12">
      {/* 1. Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase font-medium flex items-center justify-center gap-1.5">
          <Sparkles size={14} />
          <span>Full Product Index &amp; Brand Directory</span>
        </p>
        <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)]">
          Fragrance Directory
        </h1>
        <div className="luxury-divider" />
        <p className="text-[var(--color-text-secondary)] text-sm md:text-base leading-relaxed font-light">
          A comprehensive A–Z index of over 500 concentrated perfume oils, designer impressions, traditional attars, and Arabian bakhoor supplied directly from Bottle Gali, Saddar, Karachi.
        </p>

        {/* Directory Stats Counter */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-2xl mx-auto">
          <div className="bg-white border border-[var(--color-border)] p-3 rounded-xs text-center shadow-2xs">
            <span className="block text-xl font-serif font-bold text-gray-900">
              {products.length}+
            </span>
            <span className="text-[11px] text-gray-500 uppercase tracking-wider">
              Perfume Oils
            </span>
          </div>
          <div className="bg-white border border-[var(--color-border)] p-3 rounded-xs text-center shadow-2xs">
            <span className="block text-xl font-serif font-bold text-gray-900">
              {brands.length}
            </span>
            <span className="text-[11px] text-gray-500 uppercase tracking-wider">
              Brands &amp; Houses
            </span>
          </div>
          <div className="bg-white border border-[var(--color-border)] p-3 rounded-xs text-center shadow-2xs">
            <span className="block text-xl font-serif font-bold text-gray-900">
              {categories.length}
            </span>
            <span className="text-[11px] text-gray-500 uppercase tracking-wider">
              Core Categories
            </span>
          </div>
          <div className="bg-white border border-[var(--color-border)] p-3 rounded-xs text-center shadow-2xs">
            <span className="block text-xl font-serif font-bold text-[#1f3c2a]">
              100%
            </span>
            <span className="text-[11px] text-gray-500 uppercase tracking-wider">
              Wholesale Purity
            </span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Search & Category Filter */}
      <div className="bg-white border border-[var(--color-border)] p-5 rounded-xs shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by perfume name, brand, or SKU..."
              className="w-full pl-9 pr-3 py-2 border border-[var(--color-border)] text-xs focus:outline-none focus:border-[#1f3c2a] rounded-xs"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`px-3 py-1.5 text-xs rounded-xs font-medium transition-colors ${
                selectedCategory === "ALL"
                  ? "bg-[#1f3c2a] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Categories ({products.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.slug)}
                className={`px-3 py-1.5 text-xs rounded-xs font-medium transition-colors ${
                  selectedCategory === c.slug
                    ? "bg-[#1f3c2a] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {c.name} ({c.count})
              </button>
            ))}
          </div>
        </div>

        {/* 3. A–Z Quick Jump Bar */}
        <div className="border-t border-gray-100 pt-3 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mr-2">
            Jump to:
          </span>
          {activeLetters.map((letter) => (
            <a
              key={letter}
              href={`#section-${letter}`}
              className="w-7 h-7 flex items-center justify-center text-xs font-semibold rounded-xs border border-[var(--color-border)] bg-gray-50 hover:bg-[#1f3c2a] hover:text-white hover:border-[#1f3c2a] transition-colors"
            >
              {letter}
            </a>
          ))}
          <a
            href="#section-brands"
            className="px-2.5 h-7 flex items-center justify-center text-xs font-semibold rounded-xs border border-[var(--color-border)] bg-gray-50 hover:bg-[#1f3c2a] hover:text-white transition-colors"
          >
            All Brands
          </a>
        </div>
      </div>

      {/* 4. Alphabetical Product Listings */}
      <div className="space-y-10">
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[var(--color-border)] p-12 text-center rounded-xs space-y-2">
            <Package className="w-10 h-10 text-gray-300 mx-auto" />
            <h3 className="text-sm font-semibold text-gray-800">
              No matching fragrances found
            </h3>
            <p className="text-xs text-gray-500">
              Try adjusting your search keyword or clearing the category filter.
            </p>
          </div>
        ) : (
          activeLetters.map((letter) => {
            const items = groupedProducts[letter] || [];
            if (items.length === 0) return null;

            return (
              <section
                key={letter}
                id={`section-${letter}`}
                className="bg-white border border-[var(--color-border)] rounded-xs p-6 shadow-2xs space-y-4 scroll-mt-24"
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#1f3c2a] text-white font-serif font-bold text-sm flex items-center justify-center shadow-xs">
                      {letter}
                    </span>
                    <h2 className="text-lg font-serif font-medium text-gray-900">
                      Fragrances Starting With &ldquo;{letter}&rdquo;
                    </h2>
                  </div>
                  <span className="text-xs text-gray-400 font-medium">
                    {items.length} {items.length === 1 ? "fragrance" : "fragrances"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((prod) => (
                    <div
                      key={prod.id}
                      className="border border-gray-100 hover:border-[#1f3c2a] p-3 rounded-xs transition-colors group bg-gray-50/50 hover:bg-white flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/product/${prod.slug}`}
                            className="text-xs font-semibold text-gray-900 group-hover:text-[#1f3c2a] transition-colors leading-snug line-clamp-1"
                            title={prod.name}
                          >
                            {prod.name}
                          </Link>
                          {prod.sku && (
                            <span className="text-[10px] text-gray-400 font-mono shrink-0">
                              #{prod.sku}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500">
                          {prod.brandSlug && (
                            <Link
                              href={`/brands/${prod.brandSlug}`}
                              className="text-gray-600 hover:text-[#1f3c2a] hover:underline"
                            >
                              {prod.brandName}
                            </Link>
                          )}
                          {prod.brandSlug && prod.categorySlug && <span>•</span>}
                          {prod.categorySlug && (
                            <Link
                              href={`/categories/${prod.categorySlug}`}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              {prod.categoryName}
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-gray-100 text-xs">
                        <span className="font-semibold text-gray-900">
                          PKR {prod.price.toLocaleString()}
                          {prod.unit && prod.unit !== "Piece" && prod.unit !== "pc" ? (
                            <span className="text-[10px] text-gray-500 font-normal ml-0.5">
                              /{prod.unit}
                            </span>
                          ) : null}
                        </span>

                        <Link
                          href={`/product/${prod.slug}`}
                          className="text-[11px] text-[#1f3c2a] group-hover:text-[var(--color-gold)] font-medium inline-flex items-center gap-1"
                        >
                          <span>View Details</span>
                          <ChevronRight size={12} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* 5. Complete Brand Directory Hub Section */}
      <section
        id="section-brands"
        className="bg-white border border-[var(--color-border)] rounded-xs p-6 md:p-8 shadow-2xs space-y-6 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-[var(--color-gold)]">
              <Award size={14} />
              <span>World-Renowned Perfume Houses</span>
            </div>
            <h2 className="text-xl md:text-2xl font-serif font-light text-gray-900 mt-1">
              Complete Brand Directory ({brands.length} Houses)
            </h2>
          </div>
          <Link
            href="/brands"
            className="btn-luxury btn-luxury-dark text-xs self-start sm:self-auto inline-flex items-center gap-1.5"
          >
            <span>Browse Brand Showcase</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/brands/${brand.slug}`}
              className="p-2.5 border border-gray-100 hover:border-[#1f3c2a] hover:bg-gray-50/70 rounded-xs transition-colors flex items-center justify-between text-xs group"
            >
              <span className="font-medium text-gray-800 group-hover:text-[#1f3c2a] truncate">
                {brand.name}
              </span>
              <span className="text-[10px] text-gray-400 group-hover:text-gray-600 font-mono shrink-0 ml-1">
                ({brand.count})
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Footer Information Banner */}
      <div className="bg-[#1f3c2a] text-white p-8 rounded-xs text-center space-y-3 shadow-md">
        <h3 className="text-lg md:text-xl font-serif">
          Wholesale Perfume Oil Supply in Karachi, Pakistan
        </h3>
        <p className="text-xs md:text-sm text-gray-300 max-w-2xl mx-auto leading-relaxed">
          All fragrances listed in this directory are available in 100% uncut concentrate form for perfumers, retail brand owners, and attar artisans across Pakistan. Orders are dispatched directly from Bottle Gali, Saddar, Karachi.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link href="/products" className="btn-luxury !bg-white !text-black !border-white text-xs">
            Browse Live Catalog
          </Link>
          <Link href="/contact" className="btn-luxury btn-luxury-outline text-xs !text-white !border-white">
            Visit Store / Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

