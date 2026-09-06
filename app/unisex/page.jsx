import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Unisex Perfume Price in Pakistan | Long Lasting Impressions",
  description:
    "Browse unisex perfume price in Pakistan, long lasting perfume oils, attar and designer impressions at Premium Perfume Store Bottle Gali Saddar Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/unisex`,
  },
  openGraph: {
    title: "Unisex Perfume Impressions & Attar | Karachi",
    description:
      "Shop gender-neutral perfume oils, clone fragrances and attar for daily wear, gifting and special occasions. Nationwide delivery from Karachi.",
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
            <strong className="text-[var(--color-text)]">
              Premium Perfume Store
            </strong>{" "}
            in{" "}
            <strong className="text-[var(--color-text)]">
              Bottle Gali, Saddar, Karachi
            </strong>{" "}
            to explore our gender-neutral collection in person, or order via
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
          Unisex Impressions, Clone Oils and Attar
        </h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          Unisex shoppers can compare fresh, musk, oud, woody and modern
          fragrance directions without limiting the choice to a men&apos;s or
          women&apos;s label. The{" "}
          <Link
            href="/best-attar-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            best attar in Pakistan guide
          </Link>{" "}
          is useful for buyers comparing Arabic oils, oud and musk, while the{" "}
          <Link
            href="/original-vs-clone-perfume-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            original vs clone perfume guide
          </Link>{" "}
          explains what an impression means before you compare price in
          Pakistan. For modern designer-style options, browse the{" "}
          <Link
            href="/creed-impression-price-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Creed impression guide
          </Link>{" "}
          and check the exact product name, company and pack.
        </p>
      </section>
    </div>
  );
}
