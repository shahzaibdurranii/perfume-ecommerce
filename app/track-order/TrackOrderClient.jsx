"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Loader2,
  Package,
  AlertCircle,
  HelpCircle,
  Phone,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import OrderTrackerView from "@/components/OrderTrackerView";
import { trackOrderAction } from "@/app/actions/order.actions";

export default function TrackOrderClient({ initialOrder = null, settings = null }) {
  const searchParams = useSearchParams();
  const queryOrderNumber = searchParams?.get("orderNumber") || "";
  const queryAccessToken = searchParams?.get("token") || "";

  const [orderNumber, setOrderNumber] = useState(initialOrder?.orderNumber || queryOrderNumber);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(initialOrder);
  const [showSearch, setShowSearch] = useState(!initialOrder);

  const resultsRef = useRef(null);
  const inputRef = useRef(null);

  // If query param provided and no initialOrder, automatically search on load
  useEffect(() => {
    if (queryOrderNumber && !initialOrder) {
      handleLookup(queryOrderNumber, "", queryAccessToken);
    }
  }, [queryOrderNumber, initialOrder]);

  async function handleLookup(numToSearch, phoneToSearch, accessToken = queryAccessToken) {
    const term = numToSearch || orderNumber;
    if (!term.trim()) {
      setError("Please enter your Order Number.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await trackOrderAction(term.trim(), phoneToSearch || phone, accessToken);
      if (res.success && res.order) {
        setOrder(res.order);
        setShowSearch(false);
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      } else {
        setError(res.error || "No order found matching this Order Number.");
        setOrder(null);
        setShowSearch(true);
      }
    } catch {
      setError("Unable to search for order. Please check your internet connection.");
      setOrder(null);
      setShowSearch(true);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleLookup(orderNumber, phone);
  }

  function handleReset() {
    setOrder(null);
    setOrderNumber("");
    setPhone("");
    setError("");
    setShowSearch(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      inputRef.current?.focus();
    }, 150);
  }

  const whatsappPhone = settings?.whatsappNumber || "923322510815";

  return (
    <div className="space-y-6">
      {/* Top Back & Context Bar when an order is actively fetched */}
      {order && (
        <div
          ref={resultsRef}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-4 border border-[var(--color-border)] shadow-2xs rounded-xs"
        >
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-700 hover:text-[var(--color-gold)] transition-colors cursor-pointer group shrink-0"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Track Another Order</span>
          </button>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs text-gray-500">Active Order:</span>
            <span className="font-mono font-bold text-xs text-gray-900 bg-gray-100 border border-gray-200 px-2.5 py-1 rounded-xs">
              {order.orderNumber}
            </span>
            <button
              type="button"
              onClick={() => setShowSearch((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[11px] text-[var(--color-gold)] hover:underline font-medium cursor-pointer"
            >
              <span>{showSearch ? "Hide Search" : "Search Different ID"}</span>
              {showSearch ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          </div>
        </div>
      )}

      {/* Search Input Box (Shown when no order is loaded, or when user clicks Search Different ID) */}
      {showSearch && (
        <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] shadow-xs max-w-2xl mx-auto transition-all">
          <div className="text-center space-y-2 mb-6">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[var(--color-gold)]">
              Instant Customer Service
            </span>
            <h2 className="text-2xl font-serif font-light text-gray-900">
              Check Your Order Status
            </h2>
            <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
              Enter your Order Number (e.g. <span className="font-mono text-gray-700">ORD-20260921-1234</span>) to see live progress, packaging status, and courier dispatch.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Order Number *
              </label>
              <div className="relative">
                <Package className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  required
                  placeholder="e.g. ORD-20260921-1234 or 1234"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs font-mono border border-[var(--color-border)] rounded-xs focus:outline-none focus:border-[var(--color-gold)] bg-gray-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Phone Number (required unless using your private tracking link)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  required={!queryAccessToken}
                  placeholder="e.g. 0300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs border border-[var(--color-border)] rounded-xs focus:outline-none focus:border-[var(--color-gold)] bg-gray-50/50"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xs flex items-center gap-2.5 text-xs text-red-700">
                <AlertCircle size={15} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-luxury btn-luxury-dark !py-3.5 text-xs tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Searching Order...</span>
                </>
              ) : (
                <>
                  <Search size={16} />
                  <span>Track Order Now</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* Render Tracker View if Order Found */}
      {order && (
        <div className="pt-1">
          <OrderTrackerView order={order} settings={settings} />
        </div>
      )}

      {/* Helpful FAQ / Guidance Card when no order is displayed */}
      {!order && (
        <div className="max-w-2xl mx-auto luxury-card p-6 bg-white border border-[var(--color-border)] space-y-4 text-xs text-gray-600">
          <div className="flex items-center gap-2 font-semibold text-gray-900 uppercase tracking-wider text-[11px] border-b border-gray-100 pb-2">
            <HelpCircle size={15} className="text-[var(--color-gold)]" />
            <span>Where Can I Find My Order Number?</span>
          </div>

          <ul className="space-y-2 list-disc pl-4 leading-relaxed">
            <li>
              <strong>Instant Confirmation Screen:</strong> Displayed right after clicking &quot;Place Order&quot; on our website.
            </li>
            <li>
              <strong>WhatsApp Message:</strong> If you ordered or contacted us via WhatsApp, your receipt contains your Order #.
            </li>
            <li>
              <strong>Assistance:</strong> Cannot find your order number? Contact us with your delivery name or phone number on WhatsApp for immediate help.
            </li>
          </ul>

          <div className="pt-2">
            <a
              href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent("Hello! I need help finding my order details. My phone number is: ")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[var(--color-whatsapp)] font-semibold hover:underline"
            >
              <WhatsAppIcon size={14} />
              <span>Chat with Support for Order Help &rarr;</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
