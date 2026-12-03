"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, ArrowRight, Trash2, X } from "lucide-react";
import { ORDER_STATUSES, PAYMENT_STATUSES, canDeleteOrder } from "@/lib/constants";
import { deleteOrderAction, deleteOrdersAction } from "@/app/actions/order.actions";
import ConfirmModal from "@/components/admin/ConfirmModal";
import AlertModal from "@/components/admin/AlertModal";

const tabs = [
  { id: "ALL", label: "All Orders" },
  { id: "PENDING", label: "Pending" },
  { id: "CONFIRMED", label: "Confirmed" },
  { id: "PROCESSING", label: "Processing" },
  { id: "PACKED", label: "Packed" },
  { id: "SHIPPED", label: "Shipped" },
  { id: "DELIVERED", label: "Delivered" },
  { id: "CANCELLED", label: "Cancelled" },
];

export default function OrdersClient({ initialOrders = [], statusCounts = {} }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [restoreStockOnDelete, setRestoreStockOnDelete] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "error",
  });

  const filteredOrders = initialOrders.filter((order) => {
    if (activeTab !== "ALL" && order.orderStatus !== activeTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchNum = order.orderNumber.toLowerCase().includes(q);
      const matchName = order.customerName.toLowerCase().includes(q);
      const matchPhone = order.phone.toLowerCase().includes(q);
      const matchCity = order.city.toLowerCase().includes(q);
      if (!matchNum && !matchName && !matchPhone && !matchCity) return false;
    }
    return true;
  });

  const deletableFilteredOrders = filteredOrders.filter(canDeleteOrder);
  const visibleSelectedOrders = deletableFilteredOrders.filter((o) =>
    selectedIds.includes(o.id)
  );
  const allVisibleDeletableSelected =
    deletableFilteredOrders.length > 0 &&
    deletableFilteredOrders.every((o) => selectedIds.includes(o.id));

  function toggleSelectAllVisible() {
    const visibleIds = deletableFilteredOrders.map((o) => o.id);
    if (allVisibleDeletableSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  }

  function toggleSelectOrder(orderId) {
    setSelectedIds((prev) =>
      prev.includes(orderId) ? prev.filter((id) => id !== orderId) : [...prev, orderId]
    );
  }

  function openSingleDelete(order) {
    setRestoreStockOnDelete(true);
    setDeleteTarget({ mode: "single", orders: [order] });
  }

  function openBulkDelete() {
    if (visibleSelectedOrders.length === 0) return;
    setRestoreStockOnDelete(true);
    setDeleteTarget({ mode: "bulk", orders: visibleSelectedOrders });
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || deleteTarget.orders.length === 0) return;
    setIsDeleting(true);
    setFeedbackMsg("");

    try {
      if (deleteTarget.mode === "single") {
        const order = deleteTarget.orders[0];
        const res = await deleteOrderAction(order.id, {
          restoreStock: restoreStockOnDelete,
        });
        if (res.success) {
          setSelectedIds((prev) => prev.filter((id) => id !== order.id));
          setDeleteTarget(null);
          setFeedbackMsg(
            `Order #${order.orderNumber} was permanently deleted${
              res.restoredStock ? " and item stock was restored" : ""
            }.`
          );
          router.refresh();
        } else {
          setDeleteTarget(null);
          setAlertState({
            isOpen: true,
            title: "Cannot Delete Order",
            message: res.error || "Could not delete this order.",
            type: "error",
          });
        }
      } else {
        const targetIds = deleteTarget.orders.map((o) => o.id);
        const res = await deleteOrdersAction(targetIds, {
          restoreStock: restoreStockOnDelete,
        });
        if (res.success) {
          setSelectedIds((prev) => prev.filter((id) => !targetIds.includes(id)));
          setDeleteTarget(null);
          const skippedText =
            res.skippedCount > 0
              ? ` (${res.skippedCount} ineligible order(s) were skipped)`
              : "";
          setFeedbackMsg(
            `Permanently deleted ${res.deletedCount} order(s)${skippedText}.`
          );
          router.refresh();
        } else {
          setDeleteTarget(null);
          setAlertState({
            isOpen: true,
            title: "Bulk Delete Failed",
            message: res.error || "Could not delete selected orders.",
            type: "error",
          });
        }
      }
    } catch {
      setDeleteTarget(null);
      setAlertState({
        isOpen: true,
        title: "Delete Error",
        message: "An unexpected error occurred while deleting order(s).",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  const targetOrders = deleteTarget?.orders || [];
  const hasUnrestoredStockOrders = targetOrders.some(
    (o) => o.orderStatus !== "CANCELLED"
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-serif font-semibold text-gray-900">
          Orders Management
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Review, fulfill, verify payments, and track order delivery across Pakistan.
        </p>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-gray-200 pb-px">
        {tabs.map((tab) => {
          const count = tab.id === "ALL" ? initialOrders.length : statusCounts[tab.id] || 0;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-2 ${
                isActive
                  ? "border-[var(--color-charcoal)] text-gray-900"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <span>{tab.label}</span>
              {count > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isActive ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {feedbackMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xs flex items-center justify-between gap-3">
          <span>{feedbackMsg}</span>
          <button
            type="button"
            onClick={() => setFeedbackMsg("")}
            className="text-emerald-700 hover:text-emerald-950 p-0.5 cursor-pointer"
            aria-label="Dismiss message"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Search & Bulk Actions Toolbar */}
      <div className="bg-white border border-gray-200 p-4 rounded-xs shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order #, Customer Name, Phone, or City..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>

        {visibleSelectedOrders.length > 0 ? (
          <div className="flex items-center gap-2.5 bg-red-50/70 border border-red-200 px-3 py-1.5 rounded-xs">
            <span className="text-xs font-medium text-red-900">
              {visibleSelectedOrders.length} selected
            </span>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-[11px] text-gray-600 hover:text-gray-900 underline cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={openBulkDelete}
              disabled={isDeleting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Trash2 size={13} />
              <span>Delete Selected</span>
            </button>
          </div>
        ) : (
          <p className="text-[11px] text-gray-400">
            Only unpaid Pending or Cancelled orders can be deleted.
          </p>
        )}
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20 px-4">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-gray-800">No orders found</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
              {search ? "No orders match your search query." : "No orders in this status category."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="pl-4 pr-2 py-3 w-8">
                    <input
                      type="checkbox"
                      checked={allVisibleDeletableSelected}
                      onChange={toggleSelectAllVisible}
                      disabled={deletableFilteredOrders.length === 0}
                      title={
                        deletableFilteredOrders.length > 0
                          ? "Select all deletable orders in view"
                          : "No deletable orders in current view"
                      }
                      className="rounded-xs border-gray-300 text-red-600 focus:ring-red-500 disabled:opacity-40"
                    />
                  </th>
                  <th className="px-4 py-3">Order #</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Items</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Order Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => {
                  const statusObj = ORDER_STATUSES[order.orderStatus] || {
                    label: order.orderStatus,
                    color: "bg-gray-100 text-gray-800",
                  };
                  const paymentObj = PAYMENT_STATUSES[order.paymentStatus] || {
                    label: order.paymentStatus,
                    color: "bg-gray-100 text-gray-800",
                  };
                  const isDeletable = canDeleteOrder(order);
                  const isChecked = isDeletable && selectedIds.includes(order.id);

                  return (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="pl-4 pr-2 py-3.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectOrder(order.id)}
                          disabled={!isDeletable}
                          title={
                            isDeletable
                              ? `Select Order #${order.orderNumber}`
                              : "Paid or active orders cannot be deleted"
                          }
                          className="rounded-xs border-gray-300 text-red-600 focus:ring-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
                        />
                      </td>
                      <td className="px-4 py-3.5 font-mono font-medium text-gray-900">
                        {order.orderNumber}
                      </td>
                      <td className="px-4 py-3.5 text-gray-400 text-[11px]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-semibold text-gray-900 block">
                          {order.customerName}
                        </span>
                        <span className="text-[11px] text-gray-500">{order.phone}</span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-600 font-medium">
                        {order.items?.length || order._count?.items || 0} item(s)
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium block w-fit mb-0.5 ${paymentObj.color}`}
                        >
                          {paymentObj.label}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {order.paymentMethod === "BANK_TRANSFER" ? "Legacy Bank Transfer" : "Order Request"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-gray-900">
                        PKR {Number(order.total).toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusObj.color}`}
                        >
                          {statusObj.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="text-[var(--color-gold)] hover:underline font-medium inline-flex items-center gap-1"
                          >
                            <span>Manage</span>
                            <ArrowRight size={12} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => openSingleDelete(order)}
                            disabled={!isDeletable || isDeleting}
                            className={`p-1.5 rounded-xs transition-colors ${
                              isDeletable
                                ? "text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                                : "text-gray-200 cursor-not-allowed"
                            }`}
                            title={
                              isDeletable
                                ? "Delete order permanently"
                                : "Only unpaid Pending or Cancelled orders can be deleted"
                            }
                            aria-label={`Delete Order ${order.orderNumber}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => {
          if (!isDeleting) setDeleteTarget(null);
        }}
        onConfirm={handleConfirmDelete}
        title={
          deleteTarget?.mode === "single"
            ? `Delete Order #${deleteTarget.orders[0]?.orderNumber}`
            : `Delete ${targetOrders.length} Selected Order(s)`
        }
        message={
          deleteTarget?.mode === "single"
            ? hasUnrestoredStockOrders
              ? `Are you sure you want to permanently delete Order #${deleteTarget.orders[0]?.orderNumber}? This action cannot be undone.`
              : `Are you sure you want to permanently delete Order #${deleteTarget.orders[0]?.orderNumber}? Stock for this cancelled order was already restored previously. This action cannot be undone.`
            : hasUnrestoredStockOrders
            ? `Are you sure you want to permanently delete ${targetOrders.length} selected order(s)? This action cannot be undone.`
            : `Are you sure you want to permanently delete ${targetOrders.length} cancelled order(s)? Stock for cancelled orders was already restored previously. This action cannot be undone.`
        }
        confirmText={
          deleteTarget?.mode === "single"
            ? "Delete Permanently"
            : `Delete ${targetOrders.length} Order(s)`
        }
        cancelText="Cancel"
        variant="danger"
        loading={isDeleting}
      >
        {hasUnrestoredStockOrders && (
          <label className="flex items-center gap-2 text-xs text-gray-700 bg-gray-50 border border-gray-200 px-3 py-2 rounded-xs cursor-pointer select-none">
            <input
              type="checkbox"
              checked={restoreStockOnDelete}
              onChange={(e) => setRestoreStockOnDelete(e.target.checked)}
              disabled={isDeleting}
              className="rounded-xs border-gray-300 text-red-600 focus:ring-red-500"
            />
            <span>
              Restore ordered item quantities back to product stock (for pending orders)
            </span>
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
