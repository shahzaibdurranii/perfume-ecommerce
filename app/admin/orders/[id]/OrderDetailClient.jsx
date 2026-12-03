"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  Package,
  AlertCircle,
  Truck,
  DollarSign,
  User,
  MapPin,
  FileText,
  Loader2,
  Building2,
  ExternalLink,
  Eye,
  Trash2,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import {
  updateOrderStatusAction,
  updatePaymentStatusAction,
  deleteOrderAction,
} from "@/app/actions/order.actions";
import { ORDER_STATUSES, PAYMENT_STATUSES, canDeleteOrder } from "@/lib/constants";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

export default function OrderDetailClient({ order }) {
  const router = useRouter();
  const [orderStatus, setOrderStatus] = useState(order.orderStatus);
  const [paymentStatus, setPaymentStatus] = useState(order.paymentStatus);
  const [statusNote, setStatusNote] = useState("");
  const [updating, setUpdating] = useState(false);
  const [msg, setMsg] = useState("");

  // Modal states
  const [confirmPaidModalOpen, setConfirmPaidModalOpen] = useState(false);
  const [confirmDeleteModalOpen, setConfirmDeleteModalOpen] = useState(false);
  const [restoreStockOnDelete, setRestoreStockOnDelete] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const isDeletable = canDeleteOrder(order);

  const statusConfig = ORDER_STATUSES[order.orderStatus] || {
    label: order.orderStatus,
    color: "bg-gray-100 text-gray-800",
  };
  const paymentConfig = PAYMENT_STATUSES[order.paymentStatus] || {
    label: order.paymentStatus,
    color: "bg-gray-100 text-gray-800",
  };

  // WhatsApp quick contact
  const cleanPhone = order.phone.replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hello ${order.customerName}, this is Premium Perfume Store regarding your Order #${order.orderNumber}.`
  )}`;

  async function handleUpdateStatus(e) {
    e.preventDefault();
    setUpdating(true);
    setMsg("");

    try {
      if (orderStatus !== order.orderStatus) {
        await updateOrderStatusAction(order.id, orderStatus, statusNote);
      }
      if (paymentStatus !== order.paymentStatus) {
        await updatePaymentStatusAction(order.id, paymentStatus, statusNote);
      }
      setMsg("Order updated successfully!");
      setStatusNote("");
      router.refresh();
    } catch {
      setMsg("Failed to update order.");
    } finally {
      setUpdating(false);
    }
  }

  function handleQuickMarkPaid() {
    setConfirmPaidModalOpen(true);
  }

  async function handleConfirmMarkPaid() {
    setUpdating(true);
    try {
      await updatePaymentStatusAction(
        order.id,
        "PAID",
        "Payment verified and confirmed by admin."
      );
      setPaymentStatus("PAID");
      setConfirmPaidModalOpen(false);
      router.refresh();
    } catch {
      setAlertState({
        isOpen: true,
        title: "Payment Update Failed",
        message: "Failed to mark order as paid. Please try again.",
        type: "error",
      });
    } finally {
      setUpdating(false);
    }
  }

  async function handleConfirmDeleteOrder() {
    setDeleting(true);
    try {
      const res = await deleteOrderAction(order.id, {
        restoreStock: restoreStockOnDelete,
      });
      if (res.success) {
        setConfirmDeleteModalOpen(false);
        router.push("/admin/orders");
        router.refresh();
      } else {
        setConfirmDeleteModalOpen(false);
        setAlertState({
          isOpen: true,
          title: "Cannot Delete Order",
          message: res.error || "Failed to delete order.",
          type: "error",
        });
      }
    } catch {
      setConfirmDeleteModalOpen(false);
      setAlertState({
        isOpen: true,
        title: "Delete Error",
        message: "An unexpected error occurred while deleting this order.",
        type: "error",
      });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/orders"
            className="p-1.5 text-gray-500 hover:text-gray-900 border border-gray-300 bg-white rounded-xs"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-serif font-semibold text-gray-900 font-mono">
                {order.orderNumber}
              </h1>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusConfig.color}`}
              >
                {statusConfig.label}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-whatsapp)] text-white text-xs font-medium uppercase tracking-wider hover:bg-green-700 transition-colors rounded-xs shadow-xs"
        >
          <WhatsAppIcon size={15} />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xs">
          {msg}
        </div>
      )}

      {/* Payment Attention Banner */}
      {order.paymentMethod === "BANK_TRANSFER" && order.paymentStatus === "AWAITING_VERIFICATION" && (
        <div className="p-4 bg-orange-50 border border-orange-200 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-orange-900">
                Bank Transfer: Awaiting Payment Verification
              </h4>
              <p className="text-xs text-orange-700 mt-0.5">
                Customer was instructed to transfer PKR {Number(order.total).toLocaleString()} and share their receipt screenshot on WhatsApp.
              </p>
            </div>
          </div>
          <button
            onClick={handleQuickMarkPaid}
            disabled={updating}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium uppercase tracking-wider rounded-xs shrink-0 transition-colors"
          >
            Mark Payment as Verified / Paid
          </button>
        </div>
      )}

      {/* Main Grid: Details + Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Order Items + Customer Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items Table */}
          <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">
                Order Items Snapshot ({order.items.length})
              </h2>
            </div>

            <div className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <div key={item.id} className="p-4 flex items-center gap-4">
                  <img
                    src={item.imageUrl || "/images/premium-perfumes.JPG"}
                    alt=""
                    className="w-14 h-14 object-cover border border-gray-200 rounded-xs shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-gray-900 truncate">
                      {item.productName}
                    </h4>
                    {item.variantName && (
                      <span className="text-[11px] text-[var(--color-gold)] font-medium block">
                        Option: {item.variantName}
                      </span>
                    )}
                    <span className="text-[11px] text-gray-400 font-mono">
                      SKU: {item.sku || "N/A"}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-gray-900 block">
                      PKR {Number(item.totalPrice).toLocaleString()}
                    </span>
                    <span className="text-[11px] text-gray-400 block">
                      {item.quantity} &times; PKR {Number(item.unitPrice).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Financial Summary */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>PKR {Number(order.subtotal).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping / Delivery</span>
                <span>
                  {Number(order.shipping) === 0
                    ? "To be confirmed via WhatsApp"
                    : `PKR ${Number(order.shipping).toLocaleString()}`}
                </span>
              </div>
              {Number(order.discount) > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-PKR {Number(order.discount).toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-semibold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total Amount</span>
                <span>PKR {Number(order.total).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Customer & Shipping Details */}
          <div className="bg-white border border-gray-200 p-5 rounded-xs shadow-2xs space-y-4">
            <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
              Customer &amp; Shipping Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-gray-400 block">Customer Name</span>
                <span className="font-semibold text-gray-900 text-sm block">
                  {order.customerName}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-gray-400 block">Phone Number</span>
                <span className="font-semibold text-gray-900 block font-mono">
                  {order.phone}
                </span>
              </div>

              {order.email && (
                <div className="space-y-1">
                  <span className="text-gray-400 block">Email Address</span>
                  <span className="text-gray-700 block">{order.email}</span>
                </div>
              )}

              <div className="space-y-1">
                <span className="text-gray-400 block">Delivery City</span>
                <span className="font-medium text-gray-900 block">{order.city}</span>
              </div>

              <div className="sm:col-span-2 space-y-1">
                <span className="text-gray-400 block">Street Address</span>
                <span className="font-medium text-gray-800 block bg-gray-50 p-2.5 rounded-xs border border-gray-200">
                  {order.address} {order.postalCode ? `(${order.postalCode})` : ""}
                </span>
              </div>

              {order.notes && (
                <div className="sm:col-span-2 space-y-1">
                  <span className="text-gray-400 block">Customer Notes</span>
                  <p className="text-gray-600 bg-amber-50/50 p-2.5 border border-amber-200/50 rounded-xs italic">
                    &quot;{order.notes}&quot;
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 3. Order Request Card */}
          <div className="bg-white border border-gray-200 p-5 rounded-xs shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <Building2 size={15} className="text-[var(--color-gold)]" />
                <span>Order Request Details</span>
              </h2>
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                order.paymentMethod === "BANK_TRANSFER"
                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                  : "bg-blue-50 text-blue-800 border border-blue-200"
              }`}>
                {order.paymentMethod === "BANK_TRANSFER" ? "Legacy Bank Transfer" : "Awaiting Confirmation"}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs bg-gray-50 p-3 rounded-xs border border-gray-100">
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase">Request Status</span>
                  <span className="font-semibold text-gray-900">
                    {order.paymentMethod === "BANK_TRANSFER" ? paymentStatus : "Awaiting WhatsApp Confirmation"}
                  </span>
                </div>
                {paymentStatus !== "PAID" && (
                  <button
                    type="button"
                    onClick={handleQuickMarkPaid}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-xs transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 size={13} />
                    <span>Verify &amp; Mark as Paid</span>
                  </button>
                )}
              </div>

              {order.paymentMethod === "BANK_TRANSFER" ? (
                order.paymentScreenshot ? (
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-800 flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        <span>Uploaded Transfer Screenshot / Receipt</span>
                      </span>
                      <a
                        href={order.paymentScreenshot}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#1f3c2a] hover:text-[var(--color-gold)] font-medium inline-flex items-center gap-1 hover:underline"
                      >
                        <span>Open Full Size</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>

                    <div className="relative w-full h-80 rounded-sm overflow-hidden bg-gray-900/5 border border-gray-200 group">
                      <img
                        src={order.paymentScreenshot}
                        alt={`Payment Proof for Order #${order.orderNumber}`}
                        className="w-full h-full object-contain cursor-pointer transition-transform duration-200 group-hover:scale-[1.01]"
                        onClick={() => window.open(order.paymentScreenshot, "_blank")}
                      />
                      <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-xs text-white text-[10px] px-2 py-1 rounded flex items-center gap-1 pointer-events-none">
                        <Eye size={11} />
                        <span>Click Image to View Full Size</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xs space-y-2">
                    <p className="text-xs text-amber-900 font-medium">
                      No screenshot was uploaded during checkout. Customer may have shared proof via WhatsApp.
                    </p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold rounded-xs shadow-2xs transition-colors"
                    >
                      <WhatsAppIcon size={13} />
                      <span>Ask Customer for Screenshot on WhatsApp</span>
                    </a>
                  </div>
                )
              ) : (
                <p className="text-xs text-gray-500 bg-gray-50 p-2.5 rounded-xs border border-gray-100">
                  Customer submitted this request without payment. Confirm product availability with the customer on WhatsApp before arranging payment and dispatch.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Col: Status Management + Timeline */}
        <div className="space-y-6">
          {/* Status Update Form */}
          <form
            onSubmit={handleUpdateStatus}
            className="bg-white border border-gray-200 p-5 rounded-xs shadow-2xs space-y-4"
          >
            <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
              Update Order Status
            </h2>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Fulfillment Status
              </label>
              <select
                value={orderStatus}
                onChange={(e) => setOrderStatus(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 text-xs font-medium focus:outline-none"
              >
                {Object.entries(ORDER_STATUSES).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Payment Status
              </label>
              <select
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 text-xs font-medium focus:outline-none"
              >
                {Object.entries(PAYMENT_STATUSES).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Timeline Note (Optional)
              </label>
              <input
                type="text"
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                placeholder="e.g. Courier tracking # TCS-12345"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={updating}
              className="w-full py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs uppercase tracking-wider font-medium transition-colors rounded-xs flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {updating ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <span>Save Status Changes</span>
              )}
            </button>
          </form>

          {/* Chronological Timeline */}
          <div className="bg-white border border-gray-200 p-5 rounded-xs shadow-2xs space-y-4">
            <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
              Order Timeline
            </h2>

            <div className="space-y-4 relative pl-4 border-l-2 border-gray-200">
              {order.timeline?.map((entry) => (
                <div key={entry.id} className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[var(--color-gold)]" />
                  <h4 className="text-xs font-semibold text-gray-900">
                    {entry.title}
                  </h4>
                  {entry.description && (
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {entry.description}
                    </p>
                  )}
                  <span className="text-[10px] text-gray-400 block mt-1">
                    {new Date(entry.createdAt).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Delete Order (Safe Delete Zone) */}
          <div className="bg-white border border-gray-200 p-5 rounded-xs shadow-2xs space-y-3">
            <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
              Delete Order
            </h2>
            {isDeletable ? (
              <>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Permanently remove test, spam, or cancelled orders from your dashboard.{" "}
                  {order.orderStatus !== "CANCELLED"
                    ? "Ordered stock quantities can be restored back to inventory."
                    : "Stock for this cancelled order was already restored previously."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRestoreStockOnDelete(true);
                    setConfirmDeleteModalOpen(true);
                  }}
                  disabled={updating || deleting}
                  className="w-full py-2.5 border border-red-200 bg-red-50/50 hover:bg-red-600 text-red-600 hover:text-white hover:border-red-600 text-xs uppercase tracking-wider font-medium transition-colors rounded-xs flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <Trash2 size={14} />
                  <span>Delete Order Permanently</span>
                </button>
              </>
            ) : (
              <p className="text-[11px] text-gray-500 leading-relaxed bg-gray-50 p-2.5 rounded-xs border border-gray-100">
                Active or paid orders cannot be deleted directly. To delete this order, first update fulfillment status to{" "}
                <span className="font-semibold text-gray-700">Cancelled</span> and ensure payment status is not{" "}
                <span className="font-semibold text-gray-700">Paid</span>.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Mark Paid Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmPaidModalOpen}
        onClose={() => setConfirmPaidModalOpen(false)}
        onConfirm={handleConfirmMarkPaid}
        title="Verify & Mark as Paid"
        message={`Are you sure you have verified the payment for Order #${order.orderNumber}? This will set payment status to PAID and update the customer's live tracking.`}
        confirmText="Confirm & Mark Paid"
        cancelText="Cancel"
        variant="success"
        loading={updating}
      />

      {/* Delete Order Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmDeleteModalOpen}
        onClose={() => {
          if (!deleting) setConfirmDeleteModalOpen(false);
        }}
        onConfirm={handleConfirmDeleteOrder}
        title={`Delete Order #${order.orderNumber}`}
        message={
          order.orderStatus === "CANCELLED"
            ? `Are you sure you want to permanently delete Order #${order.orderNumber}? Stock for this cancelled order was already restored previously. This action cannot be undone.`
            : `Are you sure you want to permanently delete Order #${order.orderNumber}? This action cannot be undone.`
        }
        confirmText="Delete Permanently"
        cancelText="Cancel"
        variant="danger"
        loading={deleting}
      >
        {order.orderStatus !== "CANCELLED" && (
          <label className="flex items-center gap-2 text-xs text-gray-700 bg-gray-50 border border-gray-200 px-3 py-2 rounded-xs cursor-pointer select-none">
            <input
              type="checkbox"
              checked={restoreStockOnDelete}
              onChange={(e) => setRestoreStockOnDelete(e.target.checked)}
              disabled={deleting}
              className="rounded-xs border-gray-300 text-red-600 focus:ring-red-500"
            />
            <span>Restore ordered item quantities back to product stock</span>
          </label>
        )}
      </ConfirmModal>

      {/* Alert / Error Modal */}
      <AlertModal
        isOpen={alertState.isOpen}
        onClose={() => setAlertState((prev) => ({ ...prev, isOpen: false }))}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
      />
    </div>
  );
}
