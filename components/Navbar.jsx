"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useCart } from "./CartProvider";
import { getCategoriesAction } from "@/app/actions/category.actions";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import AnnouncementBar from "./AnnouncementBar";
import ProductSearchOverlay from "./ProductSearchOverlay";

export default function Navbar({
  initialSettings = null,
  initialCategories = [],
  initialSearchProducts = null,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileExpandedCat, setMobileExpandedCat] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  // Subcategory flyout only opens when hovering over a specific parent category
  const [hoveredCategory, setHoveredCategory] = useState(null);

  // 100% Dynamic categories from database
  const [categories, setCategories] = useState(initialCategories || []);
  const [storeSettings, setStoreSettings] = useState(initialSettings);
  const [loadingSettings, setLoadingSettings] = useState(!initialSettings);
  const [whatsappPhone, setWhatsappPhone] = useState(
    initialSettings?.whatsappNumber || "923322510815"
  );

  const dropdownTimerRef = useRef(null);
  const { itemCount, setIsDrawerOpen, isHydrated } = useCart();

  // Sync settings when initialSettings change
  useEffect(() => {
    if (initialSettings) {
      setStoreSettings(initialSettings);
      if (initialSettings.whatsappNumber) {
        setWhatsappPhone(initialSettings.whatsappNumber);
      }
      setLoadingSettings(false);
    }
  }, [initialSettings]);

  // Sync categories if initialCategories were provided by server
  useEffect(() => {
    if (Array.isArray(initialCategories) && initialCategories.length > 0) {
      setCategories(initialCategories);
    }
  }, [initialCategories]);

  // Client-side fallback fetch for categories and settings
  useEffect(() => {
    if (!initialCategories || initialCategories.length === 0) {
      getCategoriesAction({ activeOnly: true })
        .then((data) => {
          if (Array.isArray(data)) setCategories(data);
        })
        .catch(() => {});
    }

    if (!initialSettings) {

      getStoreSettingsAction()
        .then((settings) => {
          if (settings) {
            setStoreSettings(settings);
            if (settings.whatsappNumber) setWhatsappPhone(settings.whatsappNumber);
          }
        })
        .catch(() => {})
        .finally(() => {
          setLoadingSettings(false);
        });
    }
  }, [initialCategories, initialSettings]);

  // Real parent categories from database
  const parentCategories = categories.filter((c) => !c.parentId);

  // Active category whose subcategories should be displayed in the flyout
  const activeCategoryItem = parentCategories.find((c) => c.id === hoveredCategory);
  const activeChildren =
    activeCategoryItem?.children && activeCategoryItem.children.length > 0
      ? activeCategoryItem.children
      : null;

  function handleProductsMouseEnter() {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    // DO NOT pre-open any subcategories on hover of "Products"
    setHoveredCategory(null);
    setProductsDropdownOpen(true);
  }

  function handleProductsMouseLeave() {
    dropdownTimerRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
      setHoveredCategory(null);
    }, 200);
  }

  // Standard clean navigation links
  const navLinks = [
    { name: "New Arrivals", href: "/new-arrivals", highlight: true },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Brands", href: "/brands" },
    { name: "Store", href: "/store" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 left-0 w-full z-50">
      {/* Top Promotional Announcement Bar */}
      <AnnouncementBar initialSettings={storeSettings} loading={loadingSettings} />

      {/* Main Clean Luxury Navbar */}
      <nav className="w-full bg-[#1f3c2a] text-white border-b border-[#2c533b]/40 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-3">
          {/* Brand Logo */}
          <Link href="/" className="shrink-0 flex items-center gap-2">
            <Image
              src="/images/logoonlyicon.png"
              alt="Premium Perfume Store"
              width={64}
              height={64}
              className="h-12 w-auto md:h-14 hover:opacity-90 transition-opacity"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {/* 1. Products Dropdown (Dynamic Category & Subcategory flyout) */}
            <div
              className="relative"
              onMouseEnter={handleProductsMouseEnter}
              onMouseLeave={handleProductsMouseLeave}
            >
              <Link
                href="/products"
                className="text-sm tracking-wide text-white/90 hover:text-[var(--color-gold-light)] transition-colors duration-200 inline-flex items-center gap-1.5 py-2 font-medium"
              >
                <span>Products</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    productsDropdownOpen ? "rotate-180 text-[var(--color-gold-light)]" : ""
                  }`}
                />
              </Link>

              {/* Dropdown Menu */}
              {productsDropdownOpen && parentCategories.length > 0 && (
                <div
                  className="absolute top-full left-0 mt-0 flex z-50 shadow-2xl rounded-lg animate-in fade-in slide-in-from-top-1 duration-150 border border-gray-200 bg-white overflow-hidden"
                  onMouseEnter={handleProductsMouseEnter}
                  onMouseLeave={handleProductsMouseLeave}
                >
                  {/* Left Column: Real Database Parent Categories */}
                  <div
                    className={`w-[280px] bg-white py-0 relative z-20 ${
                      activeChildren && activeChildren.length > 0
                        ? "border-r border-gray-200"
                        : ""
                    }`}
                  >
                    {/* Header */}
                    <div className="px-4 py-2 bg-gray-50/90 border-b border-gray-150 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a]">
                      <span>Categories</span>
                      <Link
                        href="/products"
                        onClick={() => {
                          setProductsDropdownOpen(false);
                          setHoveredCategory(null);
                        }}
                        className="text-[var(--color-gold)] hover:underline font-semibold text-[11px]"
                      >
                        All &rarr;
                      </Link>
                    </div>

                    <div className="max-h-[380px] overflow-y-auto no-scrollbar py-1">
                      {parentCategories.map((cat) => {
                        const hasChildren = Boolean(
                          cat.children && cat.children.length > 0
                        );
                        const isHovered = hoveredCategory === cat.id;

                        return (
                          <div
                            key={cat.id}
                            onMouseEnter={() => {
                              if (hasChildren) {
                                setHoveredCategory(cat.id);
                              } else {
                                setHoveredCategory(null);
                              }
                            }}
                            className={`group relative flex items-center justify-between px-4 py-2.5 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0 ${
                              isHovered
                                ? "bg-gray-100/90 text-[#1f3c2a] font-semibold"
                                : "text-gray-700 hover:bg-gray-50 hover:text-black"
                            }`}
                          >
                            <Link
                              href={`/categories/${cat.slug}`}
                              prefetch={false}
                              onClick={() => {
                                setProductsDropdownOpen(false);
                                setHoveredCategory(null);
                              }}
                              className="text-[13.5px] flex-1 pr-2 line-clamp-2 leading-snug block"
                            >
                              {cat.name}
                            </Link>

                            {hasChildren && (
                              <ChevronRight
                                size={14}
                                className={`shrink-0 transition-colors ${
                                  isHovered
                                    ? "text-[#1f3c2a] translate-x-0.5"
                                    : "text-gray-400 group-hover:text-gray-700"
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Real Subcategories Flyout (ONLY opened when hovering a parent with children) */}
                  {activeChildren && activeChildren.length > 0 && (
                    <div className="w-[260px] bg-white py-0 relative z-10 self-stretch min-h-full flex flex-col">
                      <div className="px-4 py-2 bg-gray-50/90 border-b border-gray-150 text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a] truncate">
                        <span>{activeCategoryItem?.name || "Subcategories"}</span>
                      </div>

                      <div className="max-h-[380px] overflow-y-auto no-scrollbar py-1 flex-1">
                        {activeChildren.map((sub) => (
                          <Link
                            key={sub.id}
                            href={`/categories/${sub.slug}`}
                            prefetch={false}
                            onClick={() => {
                              setProductsDropdownOpen(false);
                              setHoveredCategory(null);
                            }}
                            className="block px-4 py-2.5 text-[13px] text-gray-700 hover:text-[#1f3c2a] hover:bg-gray-50 border-b border-gray-50 last:border-b-0 transition-colors line-clamp-2 leading-snug"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Standard Nav Links */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm tracking-wide text-white/90 hover:text-[var(--color-gold-light)] transition-colors duration-200 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action Icons: Search, Cart & WhatsApp & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 text-gray-200 transition-colors hover:text-[var(--color-gold)]"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2 text-gray-200 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {isHydrated && itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[var(--color-gold)] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {itemCount}
                </span>
              )}
            </button>

            {/* WhatsApp Direct Link */}
            <a
              href={`https://wa.me/${whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-[var(--color-whatsapp)] transition-colors"
              aria-label="Contact on WhatsApp"
            >
              <WhatsAppIcon size={18} />
              <span className="hidden lg:inline text-xs font-medium">WhatsApp</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              className="md:hidden block text-gray-300 hover:text-white cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {searchOpen && (
        <ProductSearchOverlay
          initialProducts={initialSearchProducts}
          onClose={closeSearch}
        />
      )}

      {/* Mobile Drawer Overlay — Full-Screen Luxury Takeover at z-[100] */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-[#1f3c2a] text-white flex flex-col justify-between z-[100] overflow-y-auto animate-in fade-in duration-200">
          {/* Top Bar inside Drawer: Brand Logo + Close Button */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#162c1f] shrink-0 sticky top-0 z-10">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/images/logoonlyicon.png"
                alt="Premium Perfume Store"
                width={36}
                height={36}
                className="h-8 w-auto"
              />
              <span className="font-semibold text-sm tracking-wider text-white">
                {storeSettings?.storeName || "Premium Perfume"}
              </span>
            </Link>

            <button
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          <div className="p-5 space-y-4 flex-1">
            {/* Mobile Products Accordion — Updated with Desktop Luxury White-Card Styling */}
            <div className="border-b border-white/15 pb-4">
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="w-full flex items-center justify-between text-base font-semibold text-gray-100 hover:text-[var(--color-gold-light)] cursor-pointer"
              >
                <span>Products &amp; Collections</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${
                    mobileProductsOpen ? "rotate-180 text-[var(--color-gold-light)]" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="mt-3 bg-white text-stone-900 rounded-xl shadow-lg border border-gray-200 overflow-hidden divide-y divide-gray-150 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Quick Link to All Products */}
                  <div className="p-3 bg-gray-50 flex items-center justify-between">
                    <Link
                      href="/products"
                      onClick={() => setMobileOpen(false)}
                      className="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] hover:text-[var(--color-gold)] flex items-center gap-1.5"
                    >
                      <span>Explore All Products</span>
                      <span>&rarr;</span>
                    </Link>
                    <span className="text-[10px] font-semibold bg-[#1f3c2a]/10 text-[#1f3c2a] px-2 py-0.5 rounded-full">
                      Catalog
                    </span>
                  </div>

                  {/* Real Database Categories Accordion */}
                  <div className="p-2 space-y-1">
                    {parentCategories.map((cat) => {
                      const hasChildren = Boolean(
                        cat.children && cat.children.length > 0
                      );
                      const isExpanded = mobileExpandedCat === cat.id;

                      return (
                        <div key={cat.id} className="rounded-lg overflow-hidden transition-colors">
                          <div
                            className={`flex items-center justify-between p-2.5 rounded-lg transition-colors ${
                              isExpanded ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"
                            }`}
                          >
                            <Link
                              href={`/categories/${cat.slug}`}
                              prefetch={false}
                              onClick={() => setMobileOpen(false)}
                              className="text-[13.5px] font-medium text-stone-800 hover:text-[#1f3c2a] flex-1 pr-2"
                            >
                              {cat.name}
                            </Link>

                            {hasChildren && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setMobileExpandedCat(isExpanded ? null : cat.id);
                                }}
                                className="p-1.5 rounded-md hover:bg-gray-200 text-stone-600 transition-colors cursor-pointer"
                                aria-label={`Toggle ${cat.name} subcategories`}
                              >
                                <ChevronDown
                                  size={15}
                                  className={`transition-transform duration-200 ${
                                    isExpanded ? "rotate-180 text-[#1f3c2a]" : ""
                                  }`}
                                />
                              </button>
                            )}
                          </div>

                          {/* Subcategories Flyout Chamber */}
                          {hasChildren && isExpanded && (
                            <div className="pl-4 pr-2 py-2 space-y-1 bg-gray-50 border-t border-gray-150">
                              {cat.children.map((sub) => (
                                <Link
                                  key={sub.id}
                                  href={`/categories/${sub.slug}`}
                            prefetch={false}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-1.5 px-2.5 text-[12.5px] font-medium text-stone-600 hover:text-[#1f3c2a] hover:bg-white rounded-md transition-colors"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Other Mobile Nav Links */}
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-white/15 pb-3">
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-gray-100 hover:text-[var(--color-gold-light)] flex items-center justify-between transition-colors"
                >
                  <span>{link.name}</span>
                  {link.highlight && (
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-[var(--color-gold)] text-black px-2 py-0.5 rounded-xs">
                      NEW
                    </span>
                  )}
                </Link>
              </div>
            ))}
          </div>

          {/* Bottom Mobile Drawer Actions */}
          <div className="p-5 pt-2 space-y-2.5 border-t border-white/10 bg-[#162c1f] shrink-0">
            <button
              onClick={() => {
                setMobileOpen(false);
                setIsDrawerOpen(true);
              }}
              className="w-full btn-luxury btn-luxury-outline !text-white !border-white/30 hover:!border-white flex items-center justify-center gap-2 cursor-pointer py-2 text-xs uppercase tracking-wider"
            >
              <ShoppingBag size={15} />
              <span>View Cart {isHydrated && itemCount > 0 ? `(${itemCount})` : ""}</span>
            </button>

            <a
              href={`https://wa.me/${whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white flex items-center justify-center gap-2 py-2 text-xs uppercase tracking-wider font-semibold"
            >
              <WhatsAppIcon size={16} />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
