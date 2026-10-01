"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, SlidersHorizontal, ArrowUpDown, Layers, ShoppingBag } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";

export default function CategoryPageClient({ category, initialProducts = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedAttributeFilters, setSelectedAttributeFilters] = useState({});

  // Filter products by search and category attribute values
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku?.toLowerCase().includes(q) ||
          p.shortDescription?.toLowerCase().includes(q)
      );
    }

    // Filter by attribute selection (e.g. Material: Glass)
    Object.entries(selectedAttributeFilters).forEach(([attrId, selectedVal]) => {
      if (!selectedVal) return;
      result = result.filter((p) => {
        const pAttr = p.attributeValues?.find((av) => av.attributeId === attrId);
        if (!pAttr) return false;
        if (pAttr.textValue && pAttr.textValue.toLowerCase() === selectedVal.toLowerCase()) return true;
        if (pAttr.selectedValues) {
          try {
            const parsed = JSON.parse(pAttr.selectedValues);
            if (Array.isArray(parsed)) return parsed.includes(selectedVal);
          } catch {
            return pAttr.selectedValues === selectedVal;
          }
        }
        return false;
      });
    });

    // Sorting
    switch (sortBy) {
      case "price_asc":
        result.sort((a, b) => Number(a.basePrice) - Number(b.basePrice));
        break;
      case "price_desc":
        result.sort((a, b) => Number(b.basePrice) - Number(a.basePrice));
        break;
      case "name_asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return result;
  }, [initialProducts, searchTerm, sortBy, selectedAttributeFilters]);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Categories", href: "/products" },
    ...(category.parent
      ? [{ name: category.parent.name, href: `/categories/${category.parent.slug}` }]
      : []),
    { name: category.name },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <Breadcrumbs items={breadcrumbs} />

      {/* Category Header Banner */}
      <div className="relative bg-[var(--color-charcoal)] text-white p-8 md:p-14 overflow-hidden rounded-xs border border-white/10">
        {category.image && (
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover opacity-25 z-0"
            priority
          />
        )}
        <div className="relative z-10 max-w-2xl">
          <p className="text-[var(--color-gold-light)] text-xs uppercase tracking-[0.25em] font-medium mb-2">
            Catalog Collection
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-white mb-3">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {/* Subcategories (if on parent category) or Siblings (if on subcategory) */}
      {category.children?.length > 0 ? (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider font-semibold mr-1">
            Subcategories:
          </span>
          {category.children.map((sub) => (
            <Link
              key={sub.id}
              href={`/categories/${sub.slug}`}
              className="px-3.5 py-1.5 bg-white border border-[var(--color-border)] text-xs text-[var(--color-text)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-xs font-medium"
            >
              {sub.name}
            </Link>
          ))}
        </div>
      ) : category.parent?.children?.length > 0 ? (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider font-semibold mr-1">
            {category.parent.name}:
          </span>
          <Link
            href={`/categories/${category.parent.slug}`}
            className="px-3.5 py-1.5 bg-white border border-[var(--color-border)] text-xs text-[var(--color-text)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors rounded-xs font-medium"
          >
            All {category.parent.name}
          </Link>
          {category.parent.children.map((sibling) => (
            <Link
              key={sibling.id}
              href={`/categories/${sibling.slug}`}
              className={`px-3.5 py-1.5 border text-xs rounded-xs font-medium transition-colors ${
                sibling.id === category.id
                  ? "bg-[var(--color-charcoal)] text-white border-[var(--color-charcoal)]"
                  : "bg-white border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              }`}
            >
              {sibling.name}
            </Link>
          ))}
        </div>
      ) : null}

      {/* Filters Toolbar */}
      <div className="bg-white border border-[var(--color-border)] p-4 rounded-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Search ${category.name}...`}
            className="w-full pl-9 pr-3 py-2 border border-[var(--color-border)] text-xs focus:outline-none"
          />
        </div>

        {/* Attribute Filters & Sort */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {category.attributes?.map((attr) => {
            if (!attr.options?.length) return null;
            return (
              <select
                key={attr.id}
                value={selectedAttributeFilters[attr.id] || ""}
                onChange={(e) =>
                  setSelectedAttributeFilters({
                    ...selectedAttributeFilters,
                    [attr.id]: e.target.value,
                  })
                }
                className="px-3 py-2 border border-[var(--color-border)] text-xs bg-white text-gray-700 focus:outline-none"
              >
                <option value="">All {attr.name}s</option>
                {attr.options.map((opt) => (
                  <option key={opt.id} value={opt.value}>
                    {opt.value}
                  </option>
                ))}
              </select>
            );
          })}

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
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 px-4 luxury-card">
          <Layers className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-serif font-light text-gray-800">
            No products in this category yet
          </h3>
          <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto mb-5">
            {searchTerm
              ? "No products match your search or filter selection."
              : "Products added to this category in the admin panel will appear here automatically."}
          </p>
          <Link href="/products" className="btn-luxury btn-luxury-dark text-xs">
            Browse All Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 scroll-reveal-group">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
