import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Gift Perfumes — Luxury Fragrance Gifts in Pakistan",
  description:
    "Find the perfect luxury perfume gift at Premium Perfume Store. Authentic fragrances for men and women. Order via WhatsApp for delivery across Pakistan.",
  alternates: { canonical: `${SITE_CONFIG.domain}/gift-perfumes` },
};

export default function GiftPerfumesPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Gift Perfumes" },
  ];

  return (
    <main>
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/unisex.jpg"
          alt="Luxury Perfume Gifts in Karachi"
          fill
          className="z-0 opacity-40 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            The Perfect Present
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">
            Luxury Fragrance Gifts
          </h1>
          <div className="luxury-divider !my-4" />
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
            Give the gift of an unforgettable scent. Explore our curated selection of premium authentic perfume oils.
          </p>
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <section className="max-w-4xl mx-auto px-6 py-12 text-center">
        <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
          A fine fragrance is one of the most intimate and memorable gifts you can give. 
          Whether it&apos;s for a wedding, an anniversary, Eid, or a birthday, our collection of 
          authentic designer-inspired perfume oils offers a luxurious experience. 
        </p>
        <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
          Not sure what to choose? We recommend exploring our complete collection of crowd-pleasers, or selecting celebrated designer impressions and concentrated attars from Bottle Gali, Karachi.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="btn-luxury btn-luxury-gold shadow-md"
          >
            Explore All Gift Fragrances &rarr;
          </Link>
          <Link
            href="/brands"
            className="btn-luxury btn-luxury-outline"
          >
            Browse by Brand
          </Link>
        </div>
      </section>

      <VisitStoreCTA />
    </main>
  );
}
