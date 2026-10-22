import prisma from "@/lib/prisma";
import CategoryPageClient from "./CategoryPageClient";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/lib/seo";
import { serialize } from "@/lib/utils";

export const revalidate = 86400;

export async function generateStaticParams() {
  try {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
      select: { slug: true },
    });
    return categories.map((c) => ({ slug: c.slug }));
  } catch (err) {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
  });

  if (!category || !category.isActive) {
    return {
      title: "Category Not Found",
      description: "The requested category could not be found.",
    };
  }

  const title =
    category.seoTitle ||
    `${category.name} in Karachi, Pakistan | Buy Online | Premium Perfume Store`;
  const description =
    category.seoDescription ||
    category.description ||
    `Browse authentic ${category.name} at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Nationwide delivery across Pakistan.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/categories/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.domain}/categories/${category.slug}`,
      type: "website",
      images: [
        {
          url: category.image || "/images/premium-perfumes.JPG",
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      parent: {
        select: {
          id: true,
          name: true,
          slug: true,
          children: {
            where: { isActive: true },
            select: { id: true, name: true, slug: true },
          },
        },
      },
      children: {
        where: { isActive: true },
        select: { id: true, name: true, slug: true },
      },
      attributes: {
        orderBy: { sortOrder: "asc" },
        include: { options: true },
      },
    },
  });

  if (!category || !category.isActive) {
    notFound();
  }

  // Include products belonging to this category or any of its child subcategories
  const categoryIds = [category.id, ...(category.children?.map((c) => c.id) || [])];

  const products = await prisma.product.findMany({
    where: {
      categoryId: { in: categoryIds },
      status: "PUBLISHED",
      isActive: true,
    },
    orderBy: { createdAt: "desc" },
    take: 1000,
    select: {
      id: true,
      name: true,
      slug: true,
      sku: true,
      shortDescription: true,
      basePrice: true,
      compareAtPrice: true,
      stock: true,
      isNewArrival: true,
      isBestSeller: true,
      featured: true,
      unitOfMeasure: true,
      createdAt: true,
      categoryId: true,
      attributeValues: {
        select: {
          attributeId: true,
          textValue: true,
          selectedValues: true,
        },
      },
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      variants: {
        where: { isActive: true },
        select: { id: true, price: true, stock: true },
      },
      reviews: { where: { status: "APPROVED" }, select: { rating: true } },
      brand: { select: { id: true, name: true, slug: true } },
      category: { select: { id: true, name: true, slug: true } },
    },
  });

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.seoDescription || category.description,
    url: `${SITE_CONFIG.domain}/categories/${category.slug}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.slice(0, 30).map((prod, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_CONFIG.domain}/product/${prod.slug}`,
        name: prod.name,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema) }}
      />
      <CategoryPageClient category={serialize(category)} initialProducts={serialize(products)} />
    </>
  );
}
