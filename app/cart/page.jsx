"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, itemCount } = useCart();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Shopping Cart" },
  ];

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <Breadcrumbs items={breadcrumbs} />

        <div>
          <h1 className="text-3xl font-serif font-light text-[var(--color-text)]">
            Your Shopping Cart
          </h1>
          <p className="text-xs uppercase tracking-widest text-[var(--color-gold)] font-medium mt-1">
            {itemCount} {itemCount === 1 ? "Item" : "Items"} in Cart
          </p>
        </div>

        {items.length === 0 ? (
          <div className="luxury-card p-16 text-center space-y-4 max-w-lg mx-auto">
            <ShoppingBag className="w-14 h-14 text-gray-300 mx-auto stroke-1" />
            <h2 className="text-lg font-serif font-light text-[var(--color-text)]">
              Your Cart is Currently Empty
            </h2>
            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
              Before you proceed to checkout, explore our curated collection of luxury perfumes, attars, and bottles.
            </p>
            <Link href="/products" className="btn-luxury btn-luxury-dark mt-4 inline-flex">
              Explore All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Items Table */}
            <div className="lg:col-span-2 luxury-card p-6 divide-y divide-[var(--color-border-light)]">
              {items.map((item) => {
                const step = item.quantityIncrement || 1;
                const min = item.minimumQuantity || 1;

                return (
                  <div key={item.key} className="py-5 flex gap-4 first:pt-0 last:pb-0">
                    <img
                      src={item.imageUrl || "/images/premium-perfumes.JPG"}
                      alt={item.name}
                      className="w-20 h-20 object-cover border border-[var(--color-border)] shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors"
                        >
                          {item.name}
                        </Link>
                        {item.variantName && (
                          <span className="text-xs text-[var(--color-gold)] font-medium block mt-0.5">
                            Option: {item.variantName}
                          </span>
                        )}
                        {item.sku && (
                          <span className="text-[11px] text-gray-400 font-mono block">
                            SKU: {item.sku}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Quantity Step Controls */}
                        <div className="flex items-center border border-[var(--color-border)] bg-[var(--color-ivory)]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - step)}
                            disabled={item.quantity <= min}
                            className="p-1.5 text-gray-500 hover:text-gray-900 disabled:opacity-30"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="px-3 text-xs font-semibold text-[var(--color-text)] font-mono">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + step)}
                            className="p-1.5 text-gray-500 hover:text-gray-900"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-semibold text-[var(--color-text)] block">
                            PKR {(item.unitPrice * item.quantity).toLocaleString()}
                          </span>
                          <span className="text-[11px] text-[var(--color-text-muted)] block">
                            PKR {item.unitPrice.toLocaleString()} each
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.key)}
                      className="text-gray-300 hover:text-red-600 self-start p-1.5 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Order Summary Sidebar */}
            <div className="luxury-card p-6 space-y-6">
              <h2 className="text-sm font-serif font-medium uppercase tracking-wider text-[var(--color-text)] border-b border-[var(--color-border)] pb-3">
                Order Summary
              </h2>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[var(--color-text)]">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[var(--color-text-secondary)]">
                  <span>Delivery Charges</span>
                  <span className="text-[var(--color-gold)] font-medium">Confirmed via WhatsApp</span>
                </div>
                <p className="text-[11px] text-gray-400 italic">
                  Calculated based on parcel weight &amp; city after order submission.
                </p>
                <div className="flex justify-between text-base font-semibold text-[var(--color-text)] pt-3 border-t border-[var(--color-border)]">
                  <div>
                    <span>Estimated Total</span>
                    <span className="block text-[10px] font-normal text-gray-400">Excl. delivery charges</span>
                  </div>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full btn-luxury btn-luxury-dark !py-3.5 text-xs tracking-widest flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} />
              </Link>

              <div className="space-y-2 pt-2 border-t border-[var(--color-border-light)] text-[11px] text-[var(--color-text-muted)]">
                <div className="flex items-center gap-2">
                  <Truck size={14} className="text-[var(--color-gold)]" />
                  <span>Nationwide delivery across Pakistan (2-4 business days)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[var(--color-gold)]" />
                  <span>100% Genuine Perfume Oils &amp; Authentic Impressions</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
