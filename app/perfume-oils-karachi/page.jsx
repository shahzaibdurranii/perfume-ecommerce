import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Buy Authentic Perfume Oils & Attar in Karachi",
  description:
    "Shop the largest collection of authentic perfume oils and attars in Karachi. Visit Premium Perfume Store in Bottle Gali, Saddar, or order online for delivery.",
  alternates: { canonical: `${SITE_CONFIG.domain}/perfume-oils-karachi` },
  openGraph: {
    title: "Premium Perfume Oils in Karachi",
    description: "Discover highly concentrated, authentic perfume oils at Bottle Gali, Karachi.",
    url: `${SITE_CONFIG.domain}/perfume-oils-karachi`,
  },
};

export default function PerfumeOilsKarachiPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Perfume Oils Karachi" },
  ];

  return (
    <main>
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/hero1.jpg"
          alt="Premium Perfume Oils in Karachi"
          fill
          className="z-0 opacity-40 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Highly Concentrated. 100% Authentic.
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-white">
            Premium Perfume Oils in Karachi
          </h1>
          <div className="luxury-divider !my-4" />
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
            Experience the true essence of luxury fragrance. Our pure, undiluted perfume oils offer unparalleled longevity and depth, specially curated for Pakistan&apos;s climate.
          </p>
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-serif font-light text-[var(--color-text)] mb-6">Why Choose Perfume Oils (Attar) Over Sprays?</h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
          In Karachi&apos;s hot and humid weather, alcohol-based designer sprays often evaporate within a few hours. 
          Our <strong className="text-[var(--color-text)]">pure perfume oils</strong> bond with your skin, providing a rich, evolving scent profile that lasts 12-24 hours. 
          Because they contain no alcohol or cheap fillers, they are gentler on the skin and offer a much deeper olfactory experience.
        </p>
        <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
          At Premium Perfume Store, located in the historic perfume hub of <Link href="/store" className="text-[var(--color-gold)] hover:underline">Bottle Gali, Saddar</Link>, 
          we stock authentic oils inspired by the world&apos;s most prestigious designer and niche fragrance houses.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="btn-luxury btn-luxury-gold shadow-md"
          >
            Explore All Perfume Oils &rarr;
          </Link>
          <Link
            href="/store"
            className="btn-luxury btn-luxury-outline"
          >
            Visit Our Saddar Store
          </Link>
        </div>
      </section>

      <VisitStoreCTA />
    </main>
  );
}
