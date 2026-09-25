import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Building2, Truck } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import CopyBadge from "@/components/CopyBadge";
import OrderTrackerView from "@/components/OrderTrackerView";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Order Confirmation | Premium Perfume Store",
  description: "Thank you for your order. Track live packaging and dispatch progress.",
  robots: { index: false, follow: false },
};

export default async function OrderConfirmationPage({ params }) {
  const { orderNumber } = await params;

  const [order, settings] = await Promise.all([
    prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: true,
        timeline: { orderBy: { createdAt: "desc" } },
      },
    }),
    getStoreSettingsAction(),
  ]);

  if (!order) {
    notFound();
  }

  const isBankTransfer = order.paymentMethod === "BANK_TRANSFER";
  const whatsappPhone = settings?.paymentWhatsappNumber || settings?.whatsappNumber || "923322510815";

  // Pre-filled WhatsApp message
  const waMessage = `Hello! I have transferred PKR ${Number(order.total).toLocaleString()} for Order #${order.orderNumber} (Customer: ${order.customerName}). Here is my payment receipt screenshot: [Attach Screenshot]`;
  const waUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(waMessage)}`;

  // Safe serialized order for Client Component
  const serializedOrder = {
    id: order.id,
    orderNumber: order.orderNumber,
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
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    items: order.items.map((item) => ({
      id: item.id,
      productName: item.productName,
      variantName: item.variantName,
      sku: item.sku,
      unitPrice: Number(item.unitPrice),
      quantity: item.quantity,
      totalPrice: Number(item.totalPrice),
      imageUrl: item.imageUrl,
    })),
    timeline: order.timeline.map((t) => ({
      id: t.id,
      status: t.status,
      title: t.title,
      description: t.description,
      createdAt: t.createdAt.toISOString(),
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

        {/* BANK TRANSFER WHATSAPP ACTION CARD */}
        {isBankTransfer && (
          <div className="luxury-card p-6 md:p-8 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/30 border border-amber-200/80 rounded-xs space-y-5">
            <div className="flex items-start gap-3">
              <Building2 className="w-6 h-6 text-[var(--color-gold)] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                  Important: Send Payment Screenshot on WhatsApp
                </h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  To complete your order, please transfer the total amount of{" "}
                  <strong className="text-gray-900">PKR {Number(order.total).toLocaleString()}</strong> to our verified store bank account and click the WhatsApp button below to send your receipt screenshot.
                </p>
              </div>
            </div>

            {/* Bank Credentials */}
            <div className="bg-white border border-gray-200 p-4 rounded-xs text-xs space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                <div className="bg-gray-50/70 p-2.5 rounded-xs border border-gray-100">
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider mb-0.5">Bank Name:</span>
                  <span className="font-semibold text-gray-900">
                    {settings?.bankName || "Meezan Bank"}
                  </span>
                </div>
                <div className="bg-gray-50/70 p-2.5 rounded-xs border border-gray-100">
                  <span className="text-gray-400 block text-[10px] uppercase tracking-wider mb-0.5">Account Title:</span>
                  <span className="font-semibold text-gray-900">
                    {settings?.accountTitle || "Premium Perfume Store"}
                  </span>
                </div>
                <div className="bg-gray-50/70 p-2.5 rounded-xs border border-gray-100 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-gray-400 block text-[10px] uppercase tracking-wider">Account Number:</span>
                    <CopyBadge text={settings?.accountNumber || "01020304050607"} label="Account Number" />
                  </div>
                  <span className="font-mono font-bold text-gray-900 text-xs sm:text-[13px] tracking-tight">
                    {settings?.accountNumber || "01020304050607"}
                  </span>
                </div>
                <div className="sm:col-span-2 bg-gray-50/70 p-2.5 rounded-xs border border-gray-100 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-gray-400 block text-[10px] uppercase tracking-wider">IBAN:</span>
                    <CopyBadge text={settings?.iban || "PK00MEZN0000000102030405"} label="IBAN" />
                  </div>
                  <span className="font-mono font-bold text-gray-900 text-xs sm:text-[13px] tracking-wider break-all">
                    {settings?.iban || "PK00MEZN0000000102030405"}
                  </span>
                </div>
              </div>
            </div>

            {/* One-Click WhatsApp Button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white !py-4 text-xs font-semibold tracking-wider flex items-center justify-center gap-2.5 hover:opacity-90 shadow-md"
            >
              <WhatsAppIcon size={18} />
              <span>Send Payment Receipt on WhatsApp &rarr;</span>
            </a>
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
