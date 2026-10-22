import { cache } from "react";
import prisma from "@/lib/prisma";
import ProductPageClient from "./ProductPageClient";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { serialize } from "@/lib/utils";

export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const products = await prisma.product.findMany({
      where: { status: "PUBLISHED", isActive: true },
      select: { slug: true },
    });
    return products.map((product) => ({ slug: product.slug }));
  } catch (error) {
    console.error("Error generating static params for products:", error);
    return [];
  }
}

// Memoized query using React cache: deduplicates between generateMetadata and ProductDetailPage
const getProductBySlug = cache(async (slug) => {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      category: {
        include: {
          attributes: {
            include: { options: true },
          },
        },
      },
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
      attributeValues: {
        include: { attribute: true },
      },
      options: {
        orderBy: { position: "asc" },
        include: { values: true },
      },
      variants: {
        where: { isActive: true },
        orderBy: { price: "asc" },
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
      reviews: {
        where: { status: "APPROVED" },
        orderBy: { createdAt: "desc" },
      },
    },
  });
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || product.status !== "PUBLISHED" || !product.isActive) {
    return {
      title: "Product Not Found",
      description: "The requested fragrance product is not available in our catalog.",
    };
  }

  const title = product.seoTitle || `${product.name} | Premium Perfume Store Karachi`;
  const description =
    product.seoDescription ||
    product.shortDescription ||
    `Buy authentic ${product.name} at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Nationwide delivery across Pakistan.`;

  const primaryImage = product.images[0]?.url || "/images/premium-perfumes.JPG";

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/product/${product.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.domain}/product/${product.slug}`,
      type: "website",
      images: [
        {
          url: primaryImage,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [primaryImage],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || product.status !== "PUBLISHED" || !product.isActive) {
    notFound();
  }

  // Fetch settings and related products in parallel
  const [settings, relatedProducts] = await Promise.all([
    prisma.storeSettings.findFirst(),
    product.categoryId
      ? prisma.product.findMany({
          where: {
            categoryId: product.categoryId,
            id: { not: product.id },
            status: "PUBLISHED",
            isActive: true,
          },
          take: 6,
          include: {
            images: {
              orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
            },
            category: { select: { id: true, name: true, slug: true } },
            brand: { select: { id: true, name: true, slug: true } },
            reviews: { where: { status: "APPROVED" }, select: { rating: true } },
            variants: {
              where: { isActive: true },
              orderBy: { price: "asc" },
              select: { id: true, price: true, stock: true },
            },
          },
        })
      : Promise.resolve([]),
  ]);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "All Products", href: "/products" },
    ...(product.category
      ? [{ name: product.category.name, href: `/categories/${product.category.slug}` }]
      : []),
    { name: product.name },
  ];

  // Structured Data (JSON-LD)
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || product.shortDescription,
    image: product.images.map((img) => img.url),
    sku: product.sku || undefined,
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.domain}/product/${product.slug}`,
      priceCurrency: "PKR",
      price: Number(product.basePrice),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Premium Perfume Store",
      },
    },
    ...(product.reviews.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (
          product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
        ).toFixed(1),
        reviewCount: product.reviews.length,
      },
    }),
  };

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <ProductPageClient
        product={serialize(product)}
        relatedProducts={serialize(relatedProducts)}
        whatsappPhone={settings?.whatsappNumber || "923322510815"}
      />
    </main>
  );
}
