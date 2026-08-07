import { products } from "@/data/products";
import ProductPageClient from "./ProductPageClient";
import { notFound } from "next/navigation";
import {
  SITE_CONFIG,
  generateProductSchema,
  generateBreadcrumbSchema,
} from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

// Generate static params for all products (SSG)
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Generate dynamic metadata for each product page
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  const title = `${product.items} by ${product.designer} — Buy Original Perfume in Karachi`;
  const description = `Buy authentic ${product.items} perfume oil by ${product.designer} at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Company: ${product.company}. Code: ${product.code}. Order via WhatsApp or visit our shop.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/product/${product.slug}`,
    },
    openGraph: {
      title: `${product.items} — ${product.designer} | Premium Perfume Store`,
      description,
      url: `${SITE_CONFIG.domain}/product/${product.slug}`,
      type: "website",
      images: [
        {
          url: "/images/premium-perfumes.JPG",
          width: 800,
          height: 800,
          alt: `${product.items} by ${product.designer} — Available at Premium Perfume Store Karachi`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.items} — ${product.designer}`,
      description: `Original ${product.items} perfume oil available at Bottle Gali, Saddar, Karachi.`,
      images: ["/images/premium-perfumes.JPG"],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Generate structured data
  const productSchema = generateProductSchema(product);

  // Breadcrumb items
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "All Products", href: "/products" },
    { name: product.items },
  ];

  // Find related products (same designer or company)
  const relatedProducts = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.designer === product.designer || p.company === product.company)
    )
    .slice(0, 6);

  return (
    <>
      {/* Product Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      {/* Pass product + related products to client component */}
      <ProductPageClient
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}