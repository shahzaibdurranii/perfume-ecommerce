import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Truck, MapPin, ClipboardCheck, ArrowRight } from "lucide-react";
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

  const whatsappPhone = settings?.paymentWhatsappNumber || settings?.whatsappNumber || "923322510815";

  // Pre-filled WhatsApp message for support inquiries
  const waMessage = `Hello! I would like to inquire about my Order #${order.orderNumber} (Customer: ${order.customerName}, Subtotal: PKR ${Number(order.subtotal || order.total).toLocaleString()}).`;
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
              Request Received
            </span>
            <h1 className="text-2xl md:text-3xl font-serif font-light text-[var(--color-text)] mt-1">
              Thank You for Your Request!
            </h1>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              We have received your order request and our team will confirm product availability with you on WhatsApp.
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

        <div className="luxury-card p-6 md:p-8 bg-blue-50/60 border border-blue-200/60 space-y-3">
          <div className="flex items-start gap-3">
            <ClipboardCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-blue-950">Your request is being processed</h2>
              <p className="text-xs text-blue-900 mt-1 leading-relaxed">
                Our team will verify availability and calculate courier delivery charges based on parcel weight &amp; destination city. We will then contact you on WhatsApp with the final total and advance bank transfer details.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 pl-8">
            <Truck className="w-5 h-5 text-blue-600 shrink-0" />
            <p className="text-xs text-blue-900">
              Product Total: <strong>PKR {Number(order.total).toLocaleString()}</strong> (delivery charges will be confirmed via WhatsApp).
            </p>
          </div>
        </div>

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

          {/* Order Financials */}
          <div className="luxury-card p-6 bg-white border border-[var(--color-border)] space-y-3 text-xs shadow-xs">
            <h3 className="font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 flex items-center gap-2">
              <ClipboardCheck size={15} className="text-[var(--color-gold)]" />
              <span>Order Summary</span>
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Status:</span>
                <span className="font-semibold text-gray-900">
                  Awaiting WhatsApp Confirmation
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
                    {Number(order.shipping) > 0 ? `PKR ${Number(order.shipping).toLocaleString()}` : "To be confirmed via WhatsApp"}
                  </span>
                </div>
                {Number(order.discount) > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>- PKR {Number(order.discount).toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-100">
                  <div>
                    <span>Total Product Charges</span>
                    <span className="block text-[10px] font-normal text-gray-400">Delivery calculated separately</span>
                  </div>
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
