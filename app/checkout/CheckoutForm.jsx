"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  Building2,
  Banknote,
  Loader2,
  ArrowRight,
  ShoppingBag,
  RotateCcw,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import CopyBadge from "@/components/CopyBadge";
import { useCart } from "@/components/CartProvider";
import { createOrderAction } from "@/app/actions/order.actions";

export default function CheckoutForm({ settings }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isBuyNow = searchParams?.get("buyNow") === "1";
  const { items: cartItems, subtotal: cartSubtotal, clearCart, buyNowItem, clearBuyNow } = useCart();

  const paymentWhatsapp = settings?.paymentWhatsappNumber || settings?.whatsappNumber || "923322510815";

  // Active Buy Now item state with synchronous fallback to client storage
  const [activeBuyNowItem, setActiveBuyNowItem] = useState(() => {
    if (buyNowItem) return buyNowItem;
    if (typeof window !== "undefined") {
      try {
        const stored =
          sessionStorage.getItem("luxury_perfume_buy_now_v1") ||
          localStorage.getItem("luxury_perfume_buy_now_v1");
        return stored ? JSON.parse(stored) : null;
      } catch {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (buyNowItem) {
      setActiveBuyNowItem(buyNowItem);
    } else if (isBuyNow && typeof window !== "undefined") {
      try {
        const stored =
          sessionStorage.getItem("luxury_perfume_buy_now_v1") ||
          localStorage.getItem("luxury_perfume_buy_now_v1");
        if (stored) {
          setActiveBuyNowItem(JSON.parse(stored));
        }
      } catch {
        // ignore
      }
    }
  }, [buyNowItem, isBuyNow]);

  // STRICT ISOLATION:
  // If Buy Now flow, checkout ONLY the buyNowItem - NEVER fall back to regular cartItems!
  const items = isBuyNow
    ? (activeBuyNowItem ? [activeBuyNowItem] : [])
    : cartItems;

  const subtotal = isBuyNow
    ? (activeBuyNowItem ? Number(activeBuyNowItem.unitPrice) * Number(activeBuyNowItem.quantity) : 0)
    : cartSubtotal;

  // Form Fields
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Karachi");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const deliveryFee = Number(settings?.deliveryFee) || 250;
  const freeThreshold = Number(settings?.freeDeliveryThreshold) || 5000;
  const shipping = subtotal >= freeThreshold ? 0 : deliveryFee;
  const total = subtotal + shipping;

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) {
      setError("Your cart is empty. Please add items before checking out.");
      return;
    }

    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError("Please complete all required shipping fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderPayload = {
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim() || null,
        notes: notes.trim() || null,
        paymentMethod,
        items: items.map((i) => ({
          productId: i.productId,
          variantId: i.variantId,
          quantity: i.quantity,
        })),
      };

      const res = await createOrderAction(orderPayload);

      if (res.success) {
        if (isBuyNow) {
          clearBuyNow();
        } else {
          clearCart();
        }
        router.push(`/order-confirmation/${res.orderNumber}`);
      } else {
        setError(res.error || "Failed to process your order. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred while placing your order.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    if (isBuyNow) {
      return (
        <div className="luxury-card p-16 text-center space-y-4 max-w-lg mx-auto bg-white">
          <ShoppingBag className="w-14 h-14 text-gray-300 mx-auto stroke-1" />
          <h2 className="text-xl font-serif font-light text-[var(--color-text)]">
            No Instant Checkout Item Found
          </h2>
          <p className="text-xs text-[var(--color-text-secondary)]">
            Please select a product and click &quot;Buy Now&quot; to complete an instant purchase.
          </p>
          <Link href="/products" className="btn-luxury btn-luxury-dark mt-4 inline-flex">
            Browse Fragrances
          </Link>
        </div>
      );
    }

    return (
      <div className="luxury-card p-16 text-center space-y-4 max-w-lg mx-auto bg-white">
        <ShoppingBag className="w-14 h-14 text-gray-300 mx-auto stroke-1" />
        <h2 className="text-xl font-serif font-light text-[var(--color-text)]">
          Your Cart is Empty
        </h2>
        <p className="text-xs text-[var(--color-text-secondary)]">
          Add items to your cart before proceeding to checkout.
        </p>
        <Link href="/products" className="btn-luxury btn-luxury-dark mt-4 inline-flex">
          Explore Fragrances
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left 7 Columns: Delivery & Payment Details */}
      <div className="lg:col-span-7 space-y-8">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xs">
            {error}
          </div>
        )}

        {/* 1. Customer & Shipping Address */}
        <div className="luxury-card p-6 space-y-5 bg-white">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)] border-b border-[var(--color-border-light)] pb-3">
            1. Delivery Address
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Muhammad Ali"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                WhatsApp / Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XXXXXXXXX"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none"
              />
              <span className="text-[10px] text-gray-400">Used for courier delivery updates</span>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ali@example.com"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Complete Street Address *
              </label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Apartment #, Street name, Sector / Area, Landmark"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                City *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Karachi, Lahore, Islamabad"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Postal Code (Optional)
              </label>
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="e.g. 74200"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Order Notes / Delivery Instructions (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Please deliver between 2 PM and 6 PM"
                className="w-full px-3 py-2.5 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Payment Method */}
        <div className="luxury-card p-6 space-y-5 bg-white">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)] border-b border-[var(--color-border-light)] pb-3">
            2. Payment Method
          </h2>

          <div className="space-y-3">
            {/* COD Option */}
            <label
              className={`flex items-start gap-3 p-4 border rounded-xs cursor-pointer transition-colors ${
                paymentMethod === "COD"
                  ? "border-[var(--color-gold)] bg-[var(--color-gold-muted)]"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-1 text-[var(--color-gold)]"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Banknote className="w-4 h-4 text-[var(--color-gold)]" />
                  <span className="text-xs font-semibold text-[var(--color-text)]">
                    Cash on Delivery (COD)
                  </span>
                </div>
                <p className="text-[11px] text-[var(--color-text-secondary)]">
                  Pay cash directly to the courier rider upon delivery at your doorstep anywhere in Pakistan.
                </p>
              </div>
            </label>

            {/* Bank Transfer / Manual Advance Payment Option */}
            <label
              className={`flex items-start gap-3 p-4 border rounded-xs cursor-pointer transition-colors ${
                paymentMethod === "BANK_TRANSFER"
                  ? "border-[var(--color-gold)] bg-[var(--color-gold-muted)]"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="BANK_TRANSFER"
                checked={paymentMethod === "BANK_TRANSFER"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-1 text-[var(--color-gold)]"
              />
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[var(--color-gold)]" />
                  <span className="text-xs font-semibold text-[var(--color-text)]">
                    Direct Bank Transfer / Online Advance Payment
                  </span>
                </div>
                <p className="text-[11px] text-[var(--color-text-secondary)]">
                  Transfer via online banking/ATM and share your screenshot on WhatsApp for instant verification.
                </p>

                {/* Show Configured Bank Details */}
                {paymentMethod === "BANK_TRANSFER" && settings && (
                  <div className="mt-4 p-4 bg-white border border-[var(--color-border)] rounded-xs space-y-2.5 text-xs">
                    <div className="font-semibold text-gray-900 border-b border-gray-100 pb-1.5 flex items-center justify-between">
                      <span>Store Bank Account Details</span>
                      <span className="text-[10px] text-[var(--color-gold)] font-mono">Verified</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                      <div className="bg-gray-50/70 p-2.5 rounded-xs border border-gray-100">
                        <span className="text-gray-400 block text-[10px] uppercase tracking-wider mb-0.5">Bank Name</span>
                        <span className="font-semibold text-gray-800">
                          {settings.bankName || "Meezan Bank"}
                        </span>
                      </div>
                      <div className="bg-gray-50/70 p-2.5 rounded-xs border border-gray-100">
                        <span className="text-gray-400 block text-[10px] uppercase tracking-wider mb-0.5">Account Title</span>
                        <span className="font-semibold text-gray-800">
                          {settings.accountTitle || "Premium Perfume Store"}
                        </span>
                      </div>
                      <div className="bg-gray-50/70 p-2.5 rounded-xs border border-gray-100 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Account Number</span>
                          <CopyBadge text={settings.accountNumber || "01020304050607"} label="Account Number" />
                        </div>
                        <span className="font-mono font-bold text-gray-900 text-xs sm:text-[13px] tracking-tight">
                          {settings.accountNumber || "01020304050607"}
                        </span>
                      </div>
                      <div className="sm:col-span-2 bg-gray-50/70 p-2.5 rounded-xs border border-gray-100 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-gray-400 block text-[10px] uppercase tracking-wider">IBAN</span>
                          <CopyBadge text={settings.iban || "PK00MEZN0000000102030405"} label="IBAN" />
                        </div>
                        <span className="font-mono font-bold text-gray-900 text-xs sm:text-[13px] tracking-wider break-all">
                          {settings.iban || "PK00MEZN0000000102030405"}
                        </span>
                      </div>
                    </div>

                    {settings.bankInstructions && (
                      <p className="text-[11px] text-gray-600 bg-amber-50 p-2.5 border border-amber-200 rounded-xs mt-2 italic">
                        {settings.bankInstructions}
                      </p>
                    )}

                    {/* WhatsApp Payment Screenshot Proof */}
                    <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/70 p-3 rounded-xs border border-emerald-200">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 text-emerald-950 font-semibold text-xs">
                          <WhatsAppIcon size={14} />
                          <span>Send Payment Screenshot via WhatsApp</span>
                        </div>
                        <p className="text-[11px] text-emerald-800 leading-snug">
                          After making the transfer, please share your receipt screenshot for instant order verification.
                        </p>
                        <span className="text-xs font-mono font-bold text-emerald-950 block pt-0.5">
                          +{paymentWhatsapp.replace(/^\+/, "")}
                        </span>
                      </div>

                      <a
                        href={`https://wa.me/${paymentWhatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                          `Hello! I am making a bank transfer advance payment for my order on Premium Perfume Store. Here is my payment receipt/screenshot:`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold rounded-xs transition-colors shrink-0 shadow-xs cursor-pointer"
                      >
                        <WhatsAppIcon size={14} />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Order Summary */}
      <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
        <div className="luxury-card p-6 space-y-5 bg-white">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)] border-b border-[var(--color-border-light)] pb-3 flex items-center justify-between">
            <span>{isBuyNow ? "Instant Buy Review" : `Order Review (${items.length} ${items.length === 1 ? "item" : "items"})`}</span>
            {isBuyNow && (
              <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 font-bold uppercase tracking-wider rounded-xs">
                Buy Now Item
              </span>
            )}
          </h2>

          <div className="max-h-72 overflow-y-auto divide-y divide-gray-100 pr-1">
            {items.map((item) => (
              <div key={item.key} className="py-3 flex items-center gap-3">
                <img
                  src={item.imageUrl || "/images/premium-perfumes.JPG"}
                  alt=""
                  className="w-12 h-12 object-cover border border-[var(--color-border)] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-gray-900 truncate">
                    {item.name}
                  </h4>
                  {item.variantName && (
                    <span className="text-[11px] text-[var(--color-gold)] font-medium block">
                      {item.variantName}
                    </span>
                  )}
                  <span className="text-[11px] text-gray-400">Qty: {item.quantity} {item.unitOfMeasure ? (item.unitOfMeasure === "Piece" ? "pcs" : item.unitOfMeasure) : ""}</span>
                </div>
                <span className="text-xs font-semibold text-gray-900 shrink-0">
                  PKR {(item.unitPrice * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Breakdown */}
          <div className="border-t border-[var(--color-border)] pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping Fee</span>
              <span>{shipping === 0 ? "FREE" : `PKR ${shipping.toLocaleString()}`}</span>
            </div>
            {subtotal < freeThreshold && (
              <p className="text-[11px] text-[var(--color-gold)]">
                Add PKR {(freeThreshold - subtotal).toLocaleString()} more for FREE delivery!
              </p>
            )}
            <div className="flex justify-between text-base font-semibold text-gray-900 pt-3 border-t border-gray-200">
              <span>Total Payable</span>
              <span>PKR {total.toLocaleString()}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-luxury btn-luxury-dark !py-4 text-xs tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Confirming Order...</span>
              </>
            ) : (
              <>
                <span>Place Order Now</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>

          <div className="space-y-2 text-[11px] text-gray-400 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-[var(--color-gold)]" />
              <span>Safe &amp; Secure Order Processing</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={14} className="text-[var(--color-gold)]" />
              <span>Fast Courier Dispatch with Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={14} className="text-[var(--color-gold)]" />
              <span>
                Protected by 7-Day{" "}
                <Link
                  href="/refund-policy"
                  target="_blank"
                  className="text-gray-600 hover:text-[var(--color-gold)] underline font-medium"
                >
                  Refund &amp; Exchange Policy
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
