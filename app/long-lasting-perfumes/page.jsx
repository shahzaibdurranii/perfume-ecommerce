import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Long Lasting Perfumes & Attar in Pakistan",
  description:
    "Shop the best long-lasting perfumes in Pakistan. Our highly concentrated perfume oils survive the heat and last up to 24 hours. Premium Perfume Store.",
  alternates: { canonical: `${SITE_CONFIG.domain}/long-lasting-perfumes` },
};

export default function LongLastingPerfumesPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Long Lasting Perfumes" },
  ];

  return (
    <main>
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/hero2.jpg"
          alt="Long Lasting Perfumes in Pakistan"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Extreme Longevity
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">
            Long Lasting Perfumes
          </h1>
          <div className="luxury-divider !my-4" />
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <section className="max-w-4xl mx-auto px-6 py-12 text-center">
        <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
          Tired of your perfume disappearing after a few hours? You&apos;re not alone. The hot and humid climate in Pakistan 
          causes alcohol-based sprays to evaporate fast.
        </p>
        <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
          The solution? <strong className="text-[var(--color-text)]">Highly concentrated perfume oils.</strong> Because our 
          authentic attars and oils contain no alcohol, they bond with your skin and release fragrance slowly throughout the day. 
          Expect exceptional longevity from our artisanal collection.
        </p>
        <div className="mb-8">
          <Link href="/blog/best-long-lasting-perfumes-karachi" className="text-sm text-[var(--color-gold)] hover:underline">
            Read our guide on the best notes for Karachi&apos;s climate &rarr;
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="btn-luxury btn-luxury-gold shadow-md"
          >
            Explore Long Lasting Fragrances &rarr;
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
