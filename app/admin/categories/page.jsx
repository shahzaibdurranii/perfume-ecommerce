import prisma from "@/lib/prisma";
import CategoriesClient from "./CategoriesClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      parent: { select: { id: true, name: true, slug: true } },
      attributes: {
        orderBy: { sortOrder: "asc" },
        include: { options: true },
      },
      _count: { select: { products: true } },
    },
  });

  return <CategoriesClient initialCategories={serialize(categories)} />;
}
