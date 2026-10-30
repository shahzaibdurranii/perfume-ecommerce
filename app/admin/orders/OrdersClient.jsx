"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, ArrowRight } from "lucide-react";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";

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
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");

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

      {/* Search Filter */}
      <div className="bg-white border border-gray-200 p-4 rounded-xs shadow-2xs">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order #, Customer Name, Phone, or City..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>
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
                  <th className="px-5 py-3">Order #</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Items</th>
                  <th className="px-5 py-3">Payment</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Order Status</th>
                  <th className="px-5 py-3 text-right">Details</th>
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

                  return (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5 font-mono font-medium text-gray-900">
                        {order.orderNumber}
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-[11px]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="font-semibold text-gray-900 block">
                          {order.customerName}
                        </span>
                        <span className="text-[11px] text-gray-500">{order.phone}</span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-600 font-medium">
                        {order.items?.length || order._count?.items || 0} item(s)
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium block w-fit mb-0.5 ${paymentObj.color}`}
                        >
                          {paymentObj.label}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {order.paymentMethod === "BANK_TRANSFER" ? "Legacy Bank Transfer" : "Order Request"}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-gray-900">
                        PKR {Number(order.total).toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusObj.color}`}
                        >
                          {statusObj.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="text-[var(--color-gold)] hover:underline font-medium inline-flex items-center gap-1"
                        >
                          <span>Manage</span>
                          <ArrowRight size={12} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
