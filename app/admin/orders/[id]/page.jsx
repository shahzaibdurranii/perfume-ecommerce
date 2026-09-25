import prisma from "@/lib/prisma";
import OrderDetailClient from "./OrderDetailClient";
import { notFound } from "next/navigation";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }) {
  const { id } = await params;

  const order = await prisma.order.findFirst({
    where: {
      OR: [{ id }, { orderNumber: id }],
    },
    include: {
      items: true,
      timeline: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!order) {
    notFound();
  }

  return <OrderDetailClient order={serialize(order)} />;
}
