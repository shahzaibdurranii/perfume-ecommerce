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
      brand: {
        select: { id: true, name: true, slug: true },
      },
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

  // Structured Data (JSON-LD for Google Product Snippets and Merchant Listings)
  const productPrice =
    Number(product.basePrice) > 0
      ? Number(product.basePrice)
      : product.variants?.[0]?.price
      ? Number(product.variants[0].price)
      : 0;

  const currentYear = new Date().getFullYear();
  const validFrom = product.createdAt
    ? new Date(product.createdAt).toISOString().split("T")[0]
    : `${currentYear}-01-01`;
  const priceValidUntil = `${currentYear + 1}-12-31`;
  const deliveryFee = Number(settings?.deliveryFee ?? 250);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || product.shortDescription,
    image:
      product.images && product.images.length > 0
        ? product.images.map((img) => img.url)
        : [`${SITE_CONFIG.domain}/images/premium-perfumes.JPG`],
    sku: product.sku || product.slug,
    mpn: product.sku || product.slug,
    brand: {
      "@type": "Brand",
      name: product.brand?.name || "Premium Perfume Store",
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.domain}/product/${product.slug}`,
      priceCurrency: "PKR",
      price: productPrice,
      validFrom,
      priceValidUntil,
      itemCondition: "https://schema.org/NewCondition",
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Premium Perfume Store",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: deliveryFee,
          currency: "PKR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "PK",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 4,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "PK",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
        merchantReturnLink: `${SITE_CONFIG.domain}/refund-policy`,
      },
    },
    ...(product.reviews && product.reviews.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (
          product.reviews.reduce((s, r) => s + r.rating, 0) /
          product.reviews.length
        ).toFixed(1),
        reviewCount: product.reviews.length,
        bestRating: "5",
        worstRating: "1",
      },
      review: product.reviews.map((r) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: r.customerName || "Verified Customer",
        },
        datePublished: new Date(r.createdAt).toISOString().split("T")[0],
        reviewBody: r.comment || r.title || "Authentic perfume fragrance.",
        reviewRating: {
          "@type": "Rating",
          ratingValue: r.rating,
          bestRating: "5",
          worstRating: "1",
        },
      })),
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
