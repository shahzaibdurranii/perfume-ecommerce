"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  CheckCircle2,
  Package,
  Truck,
  CheckCheck,
  AlertCircle,
  Copy,
  Check,
  MapPin,
  CreditCard,
  Building2,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const MILESTONES = [
  { key: "PENDING", label: "Order Placed", desc: "Received in our system", icon: Clock },
  { key: "CONFIRMED", label: "Order Confirmed", desc: "Verified by team", icon: CheckCircle2 },
  { key: "PROCESSING", label: "Processing & Packed", desc: "Sealed & safely packaged", icon: Package },
  { key: "SHIPPED", label: "Dispatched / In Transit", desc: "Handed over to courier", icon: Truck },
  { key: "DELIVERED", label: "Delivered", desc: "Safely received", icon: CheckCheck },
];

function getMilestoneIndex(status) {
  switch (status) {
    case "PENDING":
      return 0;
    case "CONFIRMED":
      return 1;
    case "PROCESSING":
    case "PACKED":
      return 2;
    case "SHIPPED":
      return 3;
    case "DELIVERED":
      return 4;
    default:
      return 0;
  }
}

const STATUS_BADGES = {
  PENDING: { label: "Pending Verification", bg: "bg-amber-50 text-amber-800 border-amber-200" },
  CONFIRMED: { label: "Confirmed", bg: "bg-blue-50 text-blue-800 border-blue-200" },
  PROCESSING: { label: "Processing", bg: "bg-purple-50 text-purple-800 border-purple-200" },
  PACKED: { label: "Packed & Ready", bg: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  SHIPPED: { label: "In Transit / Dispatched", bg: "bg-cyan-50 text-cyan-800 border-cyan-200" },
  DELIVERED: { label: "Delivered", bg: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  CANCELLED: { label: "Cancelled", bg: "bg-rose-50 text-rose-800 border-rose-200" },
  RETURN_REQUESTED: { label: "Return Requested", bg: "bg-orange-50 text-orange-800 border-orange-200" },
  RETURNED: { label: "Returned", bg: "bg-gray-100 text-gray-800 border-gray-300" },
};

export default function OrderTrackerView({
  order,
  settings,
  showSuccessBanner = false,
}) {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const currentIdx = getMilestoneIndex(order.orderStatus);
  const isCancelled = order.orderStatus === "CANCELLED" || order.orderStatus === "RETURNED";
  const badge = STATUS_BADGES[order.orderStatus] || {
    label: order.orderStatus,
    bg: "bg-gray-100 text-gray-800 border-gray-200",
  };

  const trackingUrl = typeof window !== "undefined"
    ? `${window.location.origin}/track-order?orderNumber=${encodeURIComponent(order.orderNumber)}&token=${encodeURIComponent(order.accessToken || "")}`
    : `/track-order?orderNumber=${order.orderNumber}&token=${encodeURIComponent(order.accessToken || "")}`;

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(trackingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  }

  const whatsappPhone = settings?.whatsappNumber || "923322510815";
  const waInquiryMsg = `Hello! I would like to inquire about my Order #${order.orderNumber} (Customer: ${order.customerName}). Current status: ${order.orderStatus}.`;
  const waInquiryUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(waInquiryMsg)}`;

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in-up">
      {/* 1. Header & Order Number */}
      <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--color-gold)]">
                Live Order Tracking
              </span>
              <span className={`text-[10px] px-2.5 py-0.5 border font-semibold rounded-full uppercase tracking-wider ${badge.bg}`}>
                {badge.label}
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-serif font-light text-gray-900 mt-1">
              Order #{order.orderNumber}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Placed on {new Date(order.createdAt).toLocaleDateString("en-PK", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          <a
            href={waInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white text-xs !py-2.5 px-4 flex items-center justify-center gap-2 shrink-0 self-start sm:self-auto hover:opacity-90 transition-opacity"
          >
            <WhatsAppIcon size={16} />
            <span>Ask via WhatsApp</span>
          </a>
        </div>

        {/* Shareable Link Box */}
        <div className="bg-[var(--color-ivory)] border border-[var(--color-border)] p-3.5 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="text-[11px] font-semibold text-gray-700 block uppercase tracking-wider">
              Your Permanent Tracking Link
            </span>
            <p className="text-xs font-mono text-gray-600 truncate mt-0.5">
              {trackingUrl}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="btn-luxury btn-luxury-outline !py-2 !px-3.5 text-xs shrink-0 flex items-center justify-center gap-1.5 bg-white"
          >
            {copied ? (
              <>
                <Check size={14} className="text-emerald-600" />
                <span className="text-emerald-600 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Visual 5-Stage Milestone Stepper */}
      <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] shadow-xs space-y-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-3">
          Shipment Progress
        </h2>

        {isCancelled ? (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xs flex items-center gap-3 text-rose-800">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <div className="text-xs">
              <strong className="block font-semibold">This order has been {order.orderStatus.toLowerCase()}.</strong>
              Please reach out on WhatsApp if you have any questions or would like to reactivate.
            </div>
          </div>
        ) : (
          <div className="relative">
            {/* Desktop Stepper */}
            <div className="hidden md:grid grid-cols-5 gap-2 relative">
              {/* Connecting Line */}
              <div className="absolute top-5 left-8 right-8 h-0.5 bg-gray-200 -z-0">
                <div
                  className="h-full bg-[var(--color-gold)] transition-all duration-500"
                  style={{
                    width: `${(currentIdx / (MILESTONES.length - 1)) * 100}%`,
                  }}
                />
              </div>

              {MILESTONES.map((m, idx) => {
                const Icon = m.icon;
                const isPassed = idx < currentIdx;
                const isCurrent = idx === currentIdx;
                const isUpcoming = idx > currentIdx;

                return (
                  <div key={m.key} className="flex flex-col items-center text-center relative z-10 px-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                        isCurrent
                          ? "bg-[var(--color-gold)] border-[var(--color-gold)] text-black shadow-md ring-4 ring-amber-100"
                          : isPassed
                          ? "bg-[var(--color-charcoal)] border-[var(--color-charcoal)] text-white"
                          : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {isPassed ? <Check size={18} /> : <Icon size={18} />}
                    </div>
                    <span
                      className={`text-xs font-semibold mt-3 ${
                        isCurrent
                          ? "text-[var(--color-charcoal)]"
                          : isPassed
                          ? "text-gray-900"
                          : "text-gray-400"
                      }`}
                    >
                      {m.label}
                    </span>
                    <span className="text-[10px] text-gray-500 mt-0.5 leading-tight">
                      {m.desc}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Mobile Vertical Stepper */}
            <div className="md:hidden space-y-6 relative pl-6 border-l-2 border-gray-200 ml-3">
              {MILESTONES.map((m, idx) => {
                const Icon = m.icon;
                const isPassed = idx < currentIdx;
                const isCurrent = idx === currentIdx;

                return (
                  <div key={m.key} className="relative">
                    <div
                      className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                        isCurrent
                          ? "bg-[var(--color-gold)] border-[var(--color-gold)] text-black shadow-xs ring-4 ring-amber-100"
                          : isPassed
                          ? "bg-[var(--color-charcoal)] border-[var(--color-charcoal)] text-white"
                          : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {isPassed ? <Check size={12} /> : <Icon size={12} />}
                    </div>
                    <div className="pl-2">
                      <span
                        className={`text-xs font-semibold block ${
                          isCurrent
                            ? "text-[var(--color-charcoal)]"
                            : isPassed
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      >
                        {m.label}
                      </span>
                      <span className="text-[11px] text-gray-500 block mt-0.5">
                        {m.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Event Timeline Activity Log */}
      {order.timeline && order.timeline.length > 0 && (
        <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] shadow-xs space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-3">
            Activity &amp; Updates Log
          </h2>

          <div className="space-y-4">
            {order.timeline.map((event, i) => (
              <div key={event.id || i} className="flex items-start gap-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-[var(--color-gold)] mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-gray-900">{event.title}</span>
                    <span className="text-[11px] text-gray-400 font-mono shrink-0">
                      {new Date(event.createdAt).toLocaleDateString("en-PK", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  {event.description && (
                    <p className="text-gray-600 text-[11px] mt-0.5 leading-relaxed">
                      {event.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Two-Column Grid: Delivery Destination & Payment Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Delivery Details */}
        <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3 text-xs">
          <h3 className="font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 flex items-center gap-2">
            <MapPin size={15} className="text-[var(--color-gold)]" />
            <span>Delivery Destination</span>
          </h3>
          <div className="space-y-1 text-gray-700 leading-relaxed">
            <strong className="block text-gray-900 font-semibold">{order.customerName}</strong>
            <p>{order.address}</p>
            <p>
              {order.city} {order.postalCode ? `(${order.postalCode})` : ""}
            </p>
            <p className="font-mono text-gray-900 pt-1">Phone: {order.phone}</p>
            {order.email && <p className="text-gray-500">Email: {order.email}</p>}
          </div>
        </div>

        {/* Payment & Order Financials */}
        <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3 text-xs">
          <h3 className="font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 flex items-center gap-2">
            <CreditCard size={15} className="text-[var(--color-gold)]" />
            <span>Payment Method</span>
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Method:</span>
              <span className="font-semibold text-gray-900">
                {order.paymentMethod === "BANK_TRANSFER" ? "Legacy Bank Transfer" : "Pending Confirmation"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Payment Status:</span>
              <span className="font-semibold text-gray-900">
                {order.paymentStatus}
              </span>
            </div>
            <div className="pt-2 border-t border-gray-100 space-y-1.5">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>PKR {Number(order.subtotal).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Charges</span>
                <span className="text-[var(--color-gold)] font-medium">
                  {Number(order.shipping) > 0 ? `PKR ${Number(order.shipping).toLocaleString()}` : "Confirmed via WhatsApp"}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-100">
                <div>
                  <span>Total (Product Charges)</span>
                  <span className="block text-[10px] font-normal text-gray-400">Delivery calculated separately</span>
                </div>
                <span>PKR {Number(order.total).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Ordered Items List */}
      <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-3">
          Items Ordered ({order.items?.length || 0})
        </h3>

        <div className="divide-y divide-gray-100">
          {order.items?.map((item) => (
            <div key={item.id} className="py-3.5 flex items-center gap-4 text-xs">
              <img
                src={item.imageUrl || "/images/premium-perfumes.JPG"}
                alt={item.productName}
                className="w-14 h-14 object-cover border border-gray-200 rounded-xs shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">{item.productName}</h4>
                {item.variantName && (
                  <span className="text-[11px] text-[var(--color-gold)] font-medium block mt-0.5">
                    {item.variantName}
                  </span>
                )}
                <span className="text-[11px] text-gray-400">Qty: {item.quantity}</span>
              </div>
              <span className="font-semibold text-gray-900 shrink-0">
                PKR {Number(item.totalPrice).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Footer Navigation CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <Link
          href="/products"
          className="btn-luxury btn-luxury-outline text-xs tracking-wider inline-flex items-center gap-2"
        >
          <span>Explore More Fragrances</span>
          <ArrowRight size={14} />
        </Link>

        <a
          href={waInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--color-whatsapp)] font-semibold flex items-center gap-1.5 hover:underline"
        >
          <WhatsAppIcon size={15} />
          <span>Need help with this order? Chat with Support</span>
        </a>
      </div>
    </div>
  );
}
