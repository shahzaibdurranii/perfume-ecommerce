import prisma from "@/lib/prisma";
import ProductForm from "../../ProductForm";
import { notFound } from "next/navigation";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }) {
  const { id } = await params;

  const [product, categories, brands] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
        brand: true,
        attributeValues: true,
        options: {
          orderBy: { position: "asc" },
          include: { values: true },
        },
        variants: {
          include: {
            optionValues: {
              include: {
                optionValue: {
                  include: { option: true },
                },
              },
            },
          },
        },
      },
    }),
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

  if (!product) {
    notFound();
  }

  return (
    <ProductForm
      product={serialize(product)}
      categories={serialize(categories)}
      brands={serialize(brands)}
    />
  );
}
