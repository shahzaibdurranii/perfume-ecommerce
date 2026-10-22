import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Building2, Truck } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import OrderTrackerView from "@/components/OrderTrackerView";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import { getOrderAction } from "@/app/actions/order.actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Order Confirmation | Premium Perfume Store",
  description: "Thank you for your order. Track live packaging and dispatch progress.",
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
  const waMessage = `Hello! I have a question regarding my Order #${order.orderNumber} (Customer: ${order.customerName}, Total: PKR ${Number(order.total).toLocaleString()}).`;
  const waUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(waMessage)}`;

  // Safe serialized order for Client Component
  const serializedOrder = {
    id: order.id,
    orderNumber: order.orderNumber,
    accessToken: token,
    customerName: order.customerName,
    phone: order.phone,
    email: order.email,
    address: order.address,
    city: order.city,
    postalCode: order.postalCode,
    notes: order.notes,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    orderStatus: order.orderStatus,
    subtotal: Number(order.subtotal),
    shipping: Number(order.shipping),
    discount: Number(order.discount),
    total: Number(order.total),
    paymentScreenshot: order.paymentScreenshot || null,
    createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : new Date(order.createdAt).toISOString(),
    updatedAt: order.updatedAt instanceof Date ? order.updatedAt.toISOString() : new Date(order.updatedAt).toISOString(),
    items: (order.items || []).map((item) => ({
      id: item.id,
      productName: item.productName,
      variantName: item.variantName,
      sku: item.sku,
      unitPrice: Number(item.unitPrice),
      quantity: item.quantity,
      totalPrice: Number(item.totalPrice),
      imageUrl: item.imageUrl,
    })),
    timeline: (order.timeline || []).map((t) => ({
      id: t.id,
      status: t.status,
      title: t.title,
      description: t.description,
      createdAt: t.createdAt instanceof Date ? t.createdAt.toISOString() : new Date(t.createdAt).toISOString(),
    })),
  };

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Success Card */}
        <div className="luxury-card p-8 md:p-10 text-center bg-white space-y-4">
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
        </div>

        {/* BANK TRANSFER CONFIRMATION STATUS (No more demanding WhatsApp proof) */}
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

            <div className="pt-2 text-xs text-gray-500 border-t border-emerald-100 flex items-center justify-between flex-wrap gap-2">
              <span>Have questions about your order?</span>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-800 hover:text-emerald-950 font-medium hover:underline"
              >
                <WhatsAppIcon size={13} className="text-emerald-600" />
                <span>Contact Store Support on WhatsApp</span>
              </a>
            </div>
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

        {/* Live Order Tracker & Shipment Progress */}
        <OrderTrackerView order={serializedOrder} settings={settings} />
      </div>
    </main>
  );
}
