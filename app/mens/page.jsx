import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Best Long Lasting Men's Perfume Price in Pakistan | Karachi",
  description:
    "Find men's perfume price in Pakistan, long lasting perfume oils, attar and designer impressions at Premium Perfume Store Bottle Gali Saddar Karachi. Order on WhatsApp.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/mens`,
  },
  openGraph: {
    title: "Men's Perfume Price in Pakistan | Impressions & Attar",
    description:
      "Shop men's perfume impressions, clone scents and attar in Karachi. Compare fresh, woody, oud and long lasting perfume oils for daily wear and occasions.",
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
            At{" "}
            <strong className="text-[var(--color-text)]">
              Premium Perfume Store
            </strong>
            , we offer an extensive range of men&apos;s fragrances that cater to
            every personality and occasion. Whether you prefer woody and musky
            notes, fresh aquatic compositions, or bold oriental scents, our
            collection has the perfect fragrance for you. All our men&apos;s
            perfume oils are sourced directly from manufacturers like Givaudan,
            Global House, and Seluz — ensuring 100% authenticity and premium
            quality.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Visit our store in{" "}
            <strong className="text-[var(--color-text)]">
              Bottle Gali, Saddar, Karachi
            </strong>{" "}
            to sample these fragrances in person, or order conveniently via
            WhatsApp. We deliver across Pakistan with fast shipping.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
          Long Lasting Men&apos;s Perfume and Impression Choices
        </h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          Men searching for a long lasting perfume for men in Pakistan can use
          our{" "}
          <Link
            href="/long-lasting-perfume-men-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            men&apos;s perfume guide
          </Link>{" "}
          to compare fresh, woody, spicy, oud and designer-style oils by
          occasion. For a modern fresh direction, compare products through the{" "}
          <Link
            href="/brands/rasasi"
            className="text-[var(--color-gold)] hover:underline"
          >
            Rasasi collection
          </Link>{" "}
          and the{" "}
          <Link
            href="/best-rasasi-perfume-price-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Rasasi perfume price guide
          </Link>
          . Buyers who want a familiar designer scent at a different price point
          can also read the
          <Link
            href="/creed-impression-price-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            {" "}
            Creed impression guide
          </Link>{" "}
          or compare the{" "}
          <Link
            href="/chanel-impression-clone-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Chanel impression options
          </Link>
          . Check the product code, company, pack and current PKR price before
          ordering.
        </p>
      </section>
    </div>
  );
}
