import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Unisex Perfumes — Gender-Neutral Fragrances in Karachi",
  description:
    "Browse our curated unisex perfume collection at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Authentic gender-neutral fragrance oils for everyone. Order via WhatsApp.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/unisex`,
  },
  openGraph: {
    title: "Unisex Perfume Collection | Premium Perfume Store Karachi",
    description:
      "Discover versatile, modern unisex fragrances at Bottle Gali, Saddar, Karachi. Authentic perfume oils for everyone.",
    url: `${SITE_CONFIG.domain}/unisex`,
  },
};

export default function UnisexPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Unisex Perfumes" },
  ];

  return (
    <div>
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/unisex.jpg"
          alt="Unisex perfume collection at Premium Perfume Store — gender-neutral fragrances in Karachi"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Beyond Gender
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-white">
            Unisex Collection
          </h1>
          <div className="luxury-divider !my-4" />
          <p className="text-gray-300 text-base md:text-lg">
            Versatile, modern fragrances that transcend boundaries.
          </p>
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />
      <ProductGrid defaultCategory="unisex" />
      <VisitStoreCTA />

      <section className="bg-[var(--color-cream)] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
            Authentic Unisex Perfumes in Karachi
          </h2>
          <div className="luxury-divider !my-4" />
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
            Our unisex collection features versatile fragrances that work
            beautifully for anyone. From fresh, clean scents perfect for daily
            wear to rich, complex compositions for special occasions — these
            perfume oils are designed to complement every personality.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Visit{" "}
            <strong className="text-[var(--color-text)]">Premium Perfume Store</strong> in{" "}
            <strong className="text-[var(--color-text)]">Bottle Gali, Saddar, Karachi</strong> to
            explore our gender-neutral collection in person, or order via WhatsApp.
          </p>
        </div>
      </section>
    </div>
  );
}