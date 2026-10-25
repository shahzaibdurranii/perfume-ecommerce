import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Building2, Truck, MapPin, CreditCard, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import { getOrderAction } from "@/app/actions/order.actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Order Confirmation | Premium Perfume Store",
  description: "Thank you for your order. We are preparing it for prompt dispatch.",
  robots: { index: false, follow: false },
};

export default async function OrderConfirmationPage({ params, searchParams }) {
  const { orderNumber } = await params;
  const { token } = await searchParams;

  const [order, settings] = await Promise.all([
    getOrderAction(orderNumber, token),
    getStoreSettingsAction(),
  ]);

  if (!order) {
    notFound();
  }

  const isBankTransfer = order.paymentMethod === "BANK_TRANSFER";
  const whatsappPhone = settings?.paymentWhatsappNumber || settings?.whatsappNumber || "923322510815";

  // Pre-filled WhatsApp message for support inquiries
  const waMessage = `Hello! I would like to inquire about my Order #${order.orderNumber} (Customer: ${order.customerName}, Total: PKR ${Number(order.total).toLocaleString()}).`;
  const waUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(waMessage)}`;

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Success Card */}
        <div className="luxury-card p-8 md:p-10 text-center bg-white space-y-5 border border-[var(--color-border)] shadow-xs">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 size={36} />
          </div>

          <div>
            <span className="text-[11px] font-semibold text-[var(--color-gold)] uppercase tracking-[0.25em] block">
              Order Confirmed
            </span>
            <h1 className="text-2xl md:text-3xl font-serif font-light text-[var(--color-text)] mt-1">
              Thank You for Your Order!
            </h1>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              We have received your order and are preparing it for dispatch.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-ivory)] border border-[var(--color-border)] rounded-xs font-mono text-sm font-semibold text-gray-900">
            <span>Order #:</span>
            <span className="text-[var(--color-gold)]">{order.orderNumber}</span>
          </div>

          {/* Simple WhatsApp Button */}
          <div className="pt-2 flex justify-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white text-xs !py-3 px-6 inline-flex items-center justify-center gap-2 rounded-xs shadow-xs hover:opacity-90 transition-opacity font-semibold cursor-pointer"
            >
              <WhatsAppIcon size={18} />
              <span>Ask via WhatsApp</span>
            </a>
          </div>
        </div>

        {/* BANK TRANSFER CONFIRMATION STATUS */}
        {isBankTransfer && (
          <div className="luxury-card p-6 md:p-8 bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/30 border border-emerald-200/80 rounded-xs space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200 mt-0.5">
                <CheckCircle2 size={20} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold text-emerald-950 uppercase tracking-wider">
                    Bank Transfer &bull; Payment Received
                  </h3>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-medium px-2 py-0.5 rounded-full border border-emerald-200">
                    Under Verification
                  </span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Thank you! Your payment proof screenshot has been securely received. Our accounts team will verify the transfer against our bank records and promptly dispatch your order.
                </p>
              </div>
            </div>

            {order.paymentScreenshot && (
              <div className="bg-white border border-emerald-200/60 p-3 rounded-xs flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Building2 size={16} className="text-[#1f3c2a] shrink-0" />
                  <span className="text-gray-800 font-medium truncate">Payment Receipt Attached</span>
                </div>
                <a
                  href={order.paymentScreenshot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#1f3c2a] hover:text-[var(--color-gold)] font-semibold hover:underline shrink-0"
                >
                  View Uploaded Receipt &rarr;
                </a>
              </div>
            )}
          </div>
        )}

        {/* COD Notice */}
        {!isBankTransfer && (
          <div className="luxury-card p-5 bg-blue-50/60 border border-blue-200/60 flex items-center gap-3">
            <Truck className="w-5 h-5 text-blue-600 shrink-0" />
            <p className="text-xs text-blue-900">
              Your order is placed on <strong>Cash on Delivery (COD)</strong>. Please keep{" "}
              <strong>PKR {Number(order.total).toLocaleString()}</strong> cash ready when our courier rider arrives at your doorstep.
            </p>
          </div>
        )}

        {/* Two-Column Grid: Delivery Destination & Payment Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Delivery Details */}
          <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3 text-xs shadow-xs">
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
          <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3 text-xs shadow-xs">
            <h3 className="font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 flex items-center gap-2">
              <CreditCard size={15} className="text-[var(--color-gold)]" />
              <span>Payment Summary</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Method:</span>
                <span className="font-semibold text-gray-900">
                  {order.paymentMethod === "BANK_TRANSFER" ? "Direct Bank Transfer" : "Cash on Delivery (COD)"}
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
                  <span>Shipping Fee</span>
                  <span>{Number(order.shipping) === 0 ? "FREE" : `PKR ${Number(order.shipping).toLocaleString()}`}</span>
                </div>
                {Number(order.discount) > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>- PKR {Number(order.discount).toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total Payable</span>
                  <span>PKR {Number(order.total).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ordered Items List */}
        <div className="luxury-card p-6 md:p-8 bg-white border border-[var(--color-border)] space-y-4 shadow-xs">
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

        {/* Footer Navigation CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <Link
            href="/products"
            className="btn-luxury btn-luxury-outline text-xs tracking-wider inline-flex items-center gap-2"
          >
            <span>Explore More Fragrances</span>
            <ArrowRight size={14} />
          </Link>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[var(--color-whatsapp)] font-semibold flex items-center gap-1.5 hover:underline"
          >
            <WhatsAppIcon size={15} />
            <span>Need help with this order? Chat with Support</span>
          </a>
        </div>
      </div>
    </main>
  );
}
