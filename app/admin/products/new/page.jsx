import prisma from "@/lib/prisma";
import ProductForm from "../ProductForm";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const [categories, brands] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      include: {
        parent: true,
        attributes: {
          include: { options: true },
        },
      },
    }),
    prisma.brand.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true, logo: true },
    }),
  ]);

  return (
    <ProductForm
      categories={serialize(categories)}
      brands={serialize(brands)}
    />
  );
}
