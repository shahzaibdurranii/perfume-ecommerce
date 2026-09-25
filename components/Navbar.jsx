"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useCart } from "./CartProvider";
import { getCategoriesAction } from "@/app/actions/category.actions";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import AnnouncementBar from "./AnnouncementBar";

export default function Navbar({ initialSettings = null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [storeSettings, setStoreSettings] = useState(initialSettings);
  const [loadingSettings, setLoadingSettings] = useState(!initialSettings);
  const [whatsappPhone, setWhatsappPhone] = useState(
    initialSettings?.whatsappNumber || "923322510815"
  );
  const dropdownTimerRef = useRef(null);

  const { itemCount, setIsDrawerOpen } = useCart();

  useEffect(() => {
    if (initialSettings) {
      setStoreSettings(initialSettings);
      if (initialSettings.whatsappNumber) setWhatsappPhone(initialSettings.whatsappNumber);
      setLoadingSettings(false);
    }
  }, [initialSettings]);

  useEffect(() => {
    // Fetch active categories with skeleton indicator
    setLoadingCategories(true);
    getCategoriesAction({ activeOnly: true })
      .then((data) => {
        if (Array.isArray(data)) setCategories(data);
      })
      .catch(() => {})
      .finally(() => {
        setLoadingCategories(false);
      });

    // If initialSettings were not provided by server layout, fetch client-side
    if (!initialSettings) {
      setLoadingSettings(true);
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
  }, [initialSettings]);

  function handleMouseEnter() {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setProductsDropdownOpen(true);
  }

  function handleMouseLeave() {
    dropdownTimerRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 200);
  }

  // Cleaned, high-conversion navigation links (clutter removed)
  const navLinks = [
    { name: "New Arrivals", href: "/new-arrivals", highlight: true },
    { name: "Brands", href: "/brands" },
    { name: "Store", href: "/store" },
    { name: "Blog", href: "/blog" },
    { name: "Track Order", href: "/track-order" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 left-0 w-full z-50">
      {/* Dynamic Top Promotional Announcement Bar with Skeleton Loading */}
      <AnnouncementBar initialSettings={storeSettings} loading={loadingSettings} />

      {/* Main Luxury Navbar */}
      <nav className="w-full bg-[var(--color-charcoal)] text-white border-b border-white/10 shadow-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-3">
          {/* Brand Logo */}
          <Link href="/" className="shrink-0 flex items-center gap-2">
            <Image
              src="/images/logoonlyicon.png"
              alt="Premium Perfume Store"
              width={64}
              height={64}
              className="h-12 w-auto md:h-14 hover:opacity-90 transition-opacity"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {/* Dynamic Products Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href="/products"
                className="text-sm tracking-wide text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-200 inline-flex items-center gap-1.5 py-2 font-medium"
              >
                <span>Products</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    productsDropdownOpen ? "rotate-180 text-[var(--color-gold)]" : ""
                  }`}
                />
              </Link>

              {/* Modern Luxury Products Dropdown */}
              {productsDropdownOpen && (
                <div className="absolute top-full left-0 w-[340px] bg-[#161616]/98 backdrop-blur-md border border-white/15 border-t-2 border-t-[var(--color-gold)] shadow-2xl p-3 z-50 rounded-b-sm animate-in fade-in slide-in-from-top-1 duration-200">
                  {/* Subtle editorial header */}
                  <div className="px-2.5 pb-2.5 pt-1 border-b border-white/10 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)] font-semibold">
                      Collections & Categories
                    </span>
                    <span className="text-[10px] text-gray-400 font-light">
                      Artisanal Blends
                    </span>
                  </div>

                  {loadingCategories ? (
                    // Refined category shimmer skeleton
                    <div className="py-2.5 px-2 space-y-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center justify-between animate-pulse">
                          <div className="h-3.5 bg-white/10 rounded w-32" />
                          <div className="h-2.5 bg-white/10 rounded w-8" />
                        </div>
                      ))}
                    </div>
                  ) : categories.length === 0 ? (
                    <div className="py-4 text-gray-400 text-center text-xs">
                      <Link
                        href="/products"
                        onClick={() => setProductsDropdownOpen(false)}
                        className="text-[var(--color-gold)] hover:underline inline-flex items-center gap-1 font-medium"
                      >
                        <span>Explore Full Catalog</span>
                        <span>&rarr;</span>
                      </Link>
                    </div>
                  ) : (
                    <div className="py-1 max-h-[420px] overflow-y-auto space-y-1 divide-y divide-white/5">
                      {categories
                        .filter((c) => !c.parentId)
                        .map((cat) => (
                          <div key={cat.id} className="py-2 px-2.5 rounded-xs hover:bg-white/[0.03] transition-colors">
                            <div className="flex items-center justify-between">
                              <Link
                                href={`/categories/${cat.slug}`}
                                onClick={() => setProductsDropdownOpen(false)}
                                className="font-serif text-[13px] text-gray-100 hover:text-[var(--color-gold)] transition-colors flex items-center gap-1.5 group/title"
                              >
                                <span>{cat.name}</span>
                                <span className="text-[10px] text-gray-500 group-hover/title:text-[var(--color-gold)] transition-colors">
                                  &rarr;
                                </span>
                              </Link>
                              {Boolean(cat._count?.products) && (
                                <span className="text-[10px] text-gray-500 font-light">
                                  {cat._count.products} {cat._count.products === 1 ? "item" : "items"}
                                </span>
                              )}
                            </div>

                            {/* Clickable Subcategories */}
                            {cat.children?.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2 pl-0.5">
                                {cat.children.map((sub) => (
                                  <Link
                                    key={sub.id}
                                    href={`/categories/${sub.slug}`}
                                    onClick={() => setProductsDropdownOpen(false)}
                                    className="text-[11px] px-2 py-0.5 rounded-xs bg-white/5 hover:bg-[var(--color-gold)] hover:text-black text-gray-300 transition-colors font-light"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}

                  {/* Clean Editorial Footer */}
                  <div className="pt-2.5 mt-1 border-t border-white/10 px-2.5 flex items-center justify-between">
                    <Link
                      href="/products"
                      onClick={() => setProductsDropdownOpen(false)}
                      className="text-[var(--color-gold)] hover:text-white transition-colors text-[11px] font-medium inline-flex items-center gap-1.5 group"
                    >
                      <span>Explore All Products</span>
                      <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Navigation Links: New Arrivals, Brands, Store, Blog, Track Order, Contact */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm tracking-wide text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-200 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Action Icons: Cart & WhatsApp & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2 text-gray-200 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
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

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-[var(--color-charcoal)] text-white flex flex-col justify-between p-6 pt-20 z-40 overflow-y-auto">
          <button
            className="absolute top-5 right-6 text-gray-400 hover:text-white cursor-pointer"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>

          <div className="space-y-4">
            {/* Mobile Products Accordion */}
            <div className="border-b border-white/10 pb-3">
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="w-full flex items-center justify-between text-2xl font-serif font-light text-gray-200 hover:text-[var(--color-gold)] cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown
                  size={20}
                  className={`transition-transform duration-200 ${
                    mobileProductsOpen ? "rotate-180 text-[var(--color-gold)]" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="mt-3 pl-4 space-y-2.5 border-l border-[var(--color-gold)]">
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm text-[var(--color-gold)] font-medium"
                  >
                    Explore All Products &rarr;
                  </Link>

                  {loadingCategories ? (
                    <div className="py-2 space-y-2 animate-pulse">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-4 bg-white/10 rounded w-28 my-1.5" />
                      ))}
                    </div>
                  ) : (
                    categories
                      .filter((c) => !c.parentId)
                      .map((cat) => (
                        <div key={cat.id} className="space-y-1.5 pt-1">
                          <Link
                            href={`/categories/${cat.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="block text-sm font-medium text-gray-200 hover:text-[var(--color-gold)] transition-colors"
                          >
                            {cat.name}
                          </Link>

                          {cat.children?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pl-2 py-0.5">
                              {cat.children.map((sub) => (
                                <Link
                                  key={sub.id}
                                  href={`/categories/${sub.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="text-xs px-2.5 py-1 rounded-xs bg-white/5 text-gray-300 hover:text-black hover:bg-[var(--color-gold)] transition-colors"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                  )}
                </div>
              )}
            </div>

            {/* Mobile Navigation Links */}
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-white/10 pb-3">
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-serif font-light text-gray-200 hover:text-[var(--color-gold)] flex items-center justify-between transition-colors"
                >
                  <span>{link.name}</span>
                  {link.highlight && (
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest bg-[var(--color-gold)] text-black px-2 py-0.5 rounded-2xs">
                      NEW
                    </span>
                  )}
                </Link>
              </div>
            ))}
          </div>

          {/* Bottom Mobile Drawer Actions */}
          <div className="pt-6 space-y-3">
            <button
              onClick={() => {
                setMobileOpen(false);
                setIsDrawerOpen(true);
              }}
              className="w-full btn-luxury btn-luxury-outline text-white border-white/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={16} />
              <span>View Cart ({itemCount})</span>
            </button>

            <a
              href={`https://wa.me/${whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white flex items-center justify-center gap-2"
            >
              <WhatsAppIcon size={18} />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
