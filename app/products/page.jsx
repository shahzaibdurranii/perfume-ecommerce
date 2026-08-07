import { SITE_CONFIG } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductsPageClient from "./ProductsPageClient";

export const metadata = {
  title: "All Perfumes — Browse 325+ Authentic Fragrances",
  description:
    "Browse our complete collection of 325+ authentic perfume oils at Premium Perfume Store, Bottle Gali, Saddar, Karachi. Filter by designer, company, and more. Order via WhatsApp or visit our shop.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/products`,
  },
  openGraph: {
    title: "All Perfumes | Premium Perfume Store Karachi",
    description:
      "Browse 325+ authentic perfume oils from top designers. Filter, search, and order via WhatsApp.",
    url: `${SITE_CONFIG.domain}/products`,
  },
};

export default function ProductsPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "All Products" },
  ];

  return (
    <>
      <Breadcrumbs items={breadcrumbItems} />
      <ProductsPageClient />
    </>
  );
}