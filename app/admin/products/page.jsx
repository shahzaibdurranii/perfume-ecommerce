import prisma from "@/lib/prisma";
import ProductsClient from "./ProductsClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        slug: true,
        sku: true,
        status: true,
        basePrice: true,
        compareAtPrice: true,
        stock: true,
        isActive: true,
        lowStockThreshold: true,
        unitOfMeasure: true,
        categoryId: true,
        category: { select: { id: true, name: true, parent: { select: { name: true } } } },
        images: {
          where: { isPrimary: true },
          orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
          take: 1,
          select: { id: true, url: true, altText: true, isPrimary: true },
        },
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
