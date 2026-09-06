import { SITE_CONFIG } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductsPageClient from "./ProductsPageClient";
import Link from "next/link";

export const metadata = {
  title: "All Perfumes Price in Pakistan | Impressions, Clone & Attar",
  description:
    "Browse perfume price in Pakistan across 325+ perfume oils, attar, designer impressions and clone fragrances. Filter by brand and company, then order from Karachi via WhatsApp.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/products`,
  },
  openGraph: {
    title: "Browse Perfume Oils, Attar & Impressions | Pakistan",
    description:
      "Search 325+ men's, women's and unisex perfume oils by designer or company. Compare impressions, attar and original-style scents for delivery across Pakistan.",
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
      <section className="max-w-4xl mx-auto px-6 pb-14 text-center">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
          Browse Perfume Price and Impression Guides
        </h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          Use the collection to compare product names, companies and pack
          information, then explore focused buying guides for the search you
          have in mind. Find the{" "}
          <Link
            href="/best-lattafa-perfume-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            best Lattafa perfume in Pakistan
          </Link>
          , compare
          <Link
            href="/best-rasasi-perfume-price-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            {" "}
            Rasasi perfume price
          </Link>
          , or choose a{" "}
          <Link
            href="/best-attar-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            traditional attar
          </Link>
          . Men and women can read the relevant{" "}
          <Link
            href="/long-lasting-perfume-men-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            long-lasting men&apos;s guide
          </Link>{" "}
          or{" "}
          <Link
            href="/long-lasting-perfume-women-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            women&apos;s guide
          </Link>{" "}
          before ordering. If you are comparing an original bottle with a copy
          or impression, use the{" "}
          <Link
            href="/original-vs-clone-perfume-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            original vs clone guide
          </Link>{" "}
          and ask for the current PKR price.
        </p>
      </section>
    </>
  );
}
