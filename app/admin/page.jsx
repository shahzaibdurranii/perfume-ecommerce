import prisma from "@/lib/prisma";
import Link from "next/link";
import {
  DollarSign,
  ShoppingBag,
  Clock,
  Package,
  AlertTriangle,
  Star,
  ArrowRight,
  Plus,
  Layers,
  Settings,
} from "lucide-react";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalOrders,
    todayOrders,
    pendingOrders,
    revenueData,
    totalProducts,
    lowStockCount,
    pendingReviews,
    recentOrders,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({
      where: { createdAt: { gte: today } },
    }),
    prisma.order.count({
      where: { orderStatus: "PENDING" },
    }),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { paymentStatus: { in: ["PAID", "AWAITING_VERIFICATION"] } },
    }),
    prisma.product.count({
      where: { status: "PUBLISHED" },
    }),
    prisma.product.count({
      where: { stock: { lte: 5 }, status: "PUBLISHED" },
    }),
    prisma.review.count({
      where: { status: "PENDING" },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      include: {
        _count: { select: { items: true } },
      },
    }),
  ]);

  const totalRevenue = Number(revenueData._sum.total) || 0;

  const stats = [
    {
      title: "Total Revenue",
      value: `PKR ${totalRevenue.toLocaleString()}`,
      subtitle: "Verified & awaiting payment",
      icon: DollarSign,
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      subtitle: `${todayOrders} placed today`,
      icon: ShoppingBag,
      color: "text-blue-600 bg-blue-50 border-blue-200",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      subtitle: "Awaiting fulfillment",
      icon: Clock,
      color: "text-amber-600 bg-amber-50 border-amber-200",
    },
    {
      title: "Active Catalog",
      value: totalProducts,
      subtitle: lowStockCount > 0 ? `${lowStockCount} items low on stock` : "Inventory healthy",
      icon: Package,
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Welcome & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-gray-900">
            Overview Dashboard
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Real-time snapshot of your e-commerce store metrics and recent orders.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/categories"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-medium hover:border-[var(--color-gold)] transition-colors rounded-xs"
          >
            <Layers size={14} />
            <span>Categories</span>
          </Link>
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium transition-colors rounded-xs"
          >
            <Plus size={14} />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white border border-gray-200 p-5 rounded-xs shadow-2xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {stat.title}
                </span>
                <div className={`p-2 rounded-xs border ${stat.color}`}>
                  <Icon size={18} />
                </div>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-semibold text-gray-900">
                  {stat.value}
                </div>
                <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action alerts if items pending */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lowStockCount > 0 && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <h4 className="text-xs font-semibold text-amber-900">
                  Low Stock Alert
                </h4>
                <p className="text-xs text-amber-700">
                  {lowStockCount} {lowStockCount === 1 ? "product has" : "products have"} 5 or fewer units remaining.
                </p>
              </div>
            </div>
            <Link
              href="/admin/products"
              className="text-xs font-medium text-amber-800 hover:underline shrink-0"
            >
              View Inventory &rarr;
            </Link>
          </div>
        )}

        {pendingReviews > 0 && (
          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-indigo-600 shrink-0" />
              <div>
                <h4 className="text-xs font-semibold text-indigo-900">
                  Customer Reviews
                </h4>
                <p className="text-xs text-indigo-700">
                  {pendingReviews} new {pendingReviews === 1 ? "review" : "reviews"} awaiting moderation.
                </p>
              </div>
            </div>
            <Link
              href="/admin/reviews"
              className="text-xs font-medium text-indigo-800 hover:underline shrink-0"
            >
              Moderate &rarr;
            </Link>
          </div>
        )}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white border border-gray-200 rounded-xs shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Recent Orders
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Latest incoming purchases across Cash on Delivery and Bank Transfer.
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-[var(--color-gold)] hover:underline inline-flex items-center gap-1"
          >
            <span>All Orders</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="text-center py-16 px-4">
            <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-600 font-medium">No orders yet</p>
            <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
              Orders placed by customers through the storefront will appear here with live timeline updates.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-600 uppercase tracking-wider text-[11px] border-b border-gray-100">
                <tr>
                  <th className="px-5 py-3">Order #</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">City</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Payment</th>
                  <th className="px-5 py-3">Order Status</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => {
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
                      <td className="px-5 py-3.5 font-medium text-gray-900 font-mono">
                        {order.orderNumber}
                      </td>
                      <td className="px-5 py-3.5 text-gray-700">
                        {order.customerName}
                      </td>
                      <td className="px-5 py-3.5 text-gray-500">{order.city}</td>
                      <td className="px-5 py-3.5 font-semibold text-gray-900">
                        PKR {Number(order.total).toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${paymentObj.color}`}
                        >
                          {paymentObj.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusObj.color}`}
                        >
                          {statusObj.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-[11px]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="text-[var(--color-gold)] hover:underline font-medium"
                        >
                          Manage &rarr;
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
