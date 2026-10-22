import prisma from "@/lib/prisma";
import OrdersClient from "./OrdersClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const [orders, counts] = await Promise.all([
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        orderNumber: true,
        createdAt: true,
        customerName: true,
        phone: true,
        city: true,
        orderStatus: true,
        paymentStatus: true,
        paymentMethod: true,
        total: true,
        items: { select: { id: true } },
        _count: { select: { items: true } },
      },
    }),
    prisma.order.groupBy({
      by: ["orderStatus"],
      _count: { id: true },
    }),
  ]);

  const statusCounts = counts.reduce((acc, curr) => {
    acc[curr.orderStatus] = curr._count.id;
    return acc;
  }, {});

  return <OrdersClient initialOrders={serialize(orders)} statusCounts={statusCounts} />;
}
