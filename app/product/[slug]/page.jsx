import { products } from "@/data/products";
import ProductPageClient from "./ProductPageClient";
import { notFound } from "next/navigation";
import {
  SITE_CONFIG,
  generateProductSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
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

  const productFaqs = [
    {
      question: `Is ${product.items} an original/authentic fragrance?`,
      answer: `${product.items} is a genuine perfume oil supplied by ${product.company}. If the name includes TYPE or refers to a designer fragrance, it should be understood as an impression or inspired-by composition rather than an original designer bottle. We can explain the scent profile and let you test it in store before purchase.`,
    },
    {
      question: "How can I order this perfume?",
      answer:
        "You can order via WhatsApp by clicking the green 'Order on WhatsApp' button above. Alternatively, visit our shop at Bottle Gali, Saddar, Karachi to test and purchase in person.",
    },
    {
      question: "Do you deliver across Pakistan?",
      answer:
        "Yes, we offer nationwide delivery across Pakistan via reliable courier services. Standard delivery takes 2-3 business days within Karachi and 3-5 business days to other cities.",
    },
    {
      question: "What is the return policy?",
      answer:
        "We accept returns within 3 days of delivery if the product is unused and in its original packaging. Contact us on WhatsApp for return requests.",
    },
  ];

  // Find related products (same designer or company)
  const relatedProducts = products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.designer === product.designer || p.company === product.company),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(productFaqs)),
        }}
      />

      <Breadcrumbs items={breadcrumbItems} />

      {/* Pass product + related products to client component */}
      <ProductPageClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
