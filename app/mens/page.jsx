import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Men's Perfumes — Best Men's Fragrances in Karachi",
  description:
    "Explore our collection of 100+ authentic men's perfumes & colognes at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Dior Sauvage, Bleu de Chanel, 1 Million & more. Order via WhatsApp.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/mens`,
  },
  openGraph: {
    title: "Men's Perfume Collection | Premium Perfume Store Karachi",
    description:
      "Shop bold, refined men's fragrances at Bottle Gali, Saddar, Karachi. 100+ authentic perfume oils from top designers.",
    url: `${SITE_CONFIG.domain}/mens`,
  },
};

export default function MensPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Men's Perfumes" },
  ];

  return (
    <div>
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/mens.jpg"
          alt="Men's perfume collection at Premium Perfume Store in Bottle Gali, Saddar, Karachi"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Curated for the Modern Man
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-white">
            Men&apos;s Collection
          </h1>
          <div className="luxury-divider !my-4" />
          <p className="text-gray-300 text-base md:text-lg">
            Bold, refined fragrances crafted for confidence and distinction.
          </p>
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />
      <ProductGrid defaultCategory="men" />
      <VisitStoreCTA />

      <section className="bg-[var(--color-cream)] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
            Buy Authentic Men&apos;s Perfumes in Karachi
          </h2>
          <div className="luxury-divider !my-4" />
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
            At <strong className="text-[var(--color-text)]">Premium Perfume Store</strong>, we
            offer an extensive range of men&apos;s fragrances that cater to every
            personality and occasion. Whether you prefer woody and musky notes,
            fresh aquatic compositions, or bold oriental scents, our collection
            has the perfect fragrance for you. All our men&apos;s perfume oils are
            sourced directly from manufacturers like Givaudan, Global House, and
            Seluz — ensuring 100% authenticity and premium quality.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Visit our store in{" "}
            <strong className="text-[var(--color-text)]">Bottle Gali, Saddar, Karachi</strong> to
            sample these fragrances in person, or order conveniently via WhatsApp.
            We deliver across Pakistan with fast shipping.
          </p>
        </div>
      </section>
    </div>
  );
}