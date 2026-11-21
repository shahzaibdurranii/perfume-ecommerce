"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const pathname = usePathname();
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    itemCount,
  } = useCart();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll without layout shift
  useEffect(() => {
    if (isDrawerOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;

      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [isDrawerOpen]);

  // Auto-close drawer whenever entering checkout or order confirmation flows
  useEffect(() => {
    if (pathname?.startsWith("/checkout") || pathname?.startsWith("/order-confirmation")) {
      setIsDrawerOpen(false);
    }
  }, [pathname, setIsDrawerOpen]);

  // ESC key to close
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  if (!mounted || pathname?.startsWith("/checkout")) return null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${
        isDrawerOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isDrawerOpen}
    >
      {/* Backdrop with smooth fade */}
      <div
        style={{
          opacity: isDrawerOpen ? 1 : 0,
          transition: "opacity 450ms ease-out",
        }}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={() => setIsDrawerOpen(false)}
      />

      {/* Slide-over panel container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex sm:pl-10 pointer-events-none">
        <div
          style={{
            transform: isDrawerOpen ? "translate3d(0, 0, 0)" : "translate3d(100%, 0, 0)",
            transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1)",
            willChange: "transform",
          }}
          className="w-full sm:w-[420px] max-w-full sm:max-w-md bg-[var(--color-surface)] border-l border-[var(--color-border)] shadow-2xl flex flex-col pointer-events-auto overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-ivory)]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[var(--color-gold)]" />
              <h2 className="text-base font-serif font-medium text-[var(--color-text)]">
                Shopping Cart ({itemCount})
              </h2>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-1.5 text-gray-400 hover:text-[var(--color-text)] transition-colors rounded-sm hover:bg-gray-100 cursor-pointer"
              aria-label="Close cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-[var(--color-border-light)]">
            {items.length === 0 ? (
              <div className="text-center py-24 space-y-3">
                <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
                <p className="text-sm font-medium text-[var(--color-text)]">Your cart is empty</p>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Explore our luxury fragrance catalog and discover your signature scent.
                </p>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="mt-4 btn-luxury btn-luxury-outline text-xs cursor-pointer"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              items.map((item) => {
                const step = item.quantityIncrement || 1;
                const min = item.minimumQuantity || 1;

                return (
                  <div key={item.key} className="py-4 flex gap-3.5">
                    <img
                      src={item.imageUrl || "/images/premium-perfumes.JPG"}
                      alt={item.name}
                      className="w-16 h-16 object-cover border border-[var(--color-border)] shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setIsDrawerOpen(false)}
                        className="text-xs font-medium text-[var(--color-text)] hover:text-[var(--color-gold)] truncate block transition-colors"
                      >
                        {item.name}
                      </Link>

                      <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                        {item.variantName && (
                          <span className="text-[11px] text-[var(--color-gold)] font-medium">
                            {item.variantName}
                          </span>
                        )}
                        {min > 1 && (
                          <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-2xs font-medium">
                            MOQ: {min} {item.unitOfMeasure ? (item.unitOfMeasure === "Piece" ? "pcs" : item.unitOfMeasure) : ""}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        {/* Quantity Step Controls */}
                        <div className="flex items-center border border-[var(--color-border)] bg-[var(--color-ivory)]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - step)}
                            disabled={item.quantity <= min}
                            className="p-1 text-gray-500 hover:text-gray-900 disabled:opacity-30 cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-[var(--color-text)] font-mono">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + step)}
                            className="p-1 text-gray-500 hover:text-gray-900 cursor-pointer"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <span className="text-xs font-semibold text-[var(--color-text)] block">
                            PKR {(item.unitPrice * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.key)}
                      className="text-gray-300 hover:text-red-600 self-start p-1 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Drawer Footer */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[var(--color-border)] bg-[var(--color-ivory)] space-y-4">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[var(--color-text)] text-sm">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--color-text-muted)]">
                  Delivery charges are calculated and confirmed via WhatsApp based on parcel weight &amp; city.
                </p>
              </div>

              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full btn-luxury btn-luxury-dark !py-3 text-xs tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={14} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full text-center text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors py-1.5 cursor-pointer"
                >
                  Or Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
