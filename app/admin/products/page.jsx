import prisma from "@/lib/prisma";
import ProductsClient from "./ProductsClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: { select: { id: true, name: true, parent: { select: { name: true } } } },
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
        variants: { select: { id: true, title: true, price: true, stock: true } },
      },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, parent: { select: { name: true } } },
    }),
  ]);

  return <ProductsClient initialProducts={serialize(products)} categories={serialize(categories)} />;
}
