import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "About Us | Premium Perfume Store Karachi",
  description:
    "Learn about Premium Perfume Store, Karachi's most trusted destination for authentic perfume oils and attar. Located in Bottle Gali, Saddar since 1990.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/about`,
  },
};

export default function AboutPage() {
  const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "About Us" }];

  return (
    <main className="bg-[var(--color-ivory)]">
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/premium-perfumes.JPG" // Reusing an image
          alt="Premium Perfume Store in Bottle Gali, Karachi"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Our Heritage
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">
            About Us
          </h1>
          <div className="luxury-divider !my-4" />
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-8">
          <p className="text-xl text-center font-serif text-[var(--color-text)] mb-12">
            Since our founding, Premium Perfume Store has been dedicated to one mission: bringing the finest, authentic fragrances of the world to the people of Karachi.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)]">Our Location: The Historic Bottle Gali</h2>
          <p>
            We are proudly situated in <strong>Bottle Gali, Saddar, Karachi</strong> — the historic heart of Pakistan's perfume trade. For generations, this street has been synonymous with exquisite attars and imported fragrances. Being part of this heritage means we uphold the highest standards of quality and trust that customers have expected from Bottle Gali for decades.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-12">Our Commitment to Authenticity</h2>
          <p>
            In a market flooded with counterfeits and diluted products, we stand apart. We source our perfume oils directly from world-renowned fragrance manufacturers. We do not dilute our oils. When you purchase from Premium Perfume Store, you are guaranteed a 100% authentic, highly concentrated fragrance that delivers exceptional longevity and projection.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-12">The Collection</h2>
          <p>
            Our curated collection boasts over 325 distinct fragrances, ranging from timeless classics (like traditional oud and rose attars) to modern designer alternatives. Whether you are looking for a fresh summer scent, a warm winter oud, or a sophisticated signature fragrance, our expert staff is here to guide you.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-center border-t border-[var(--color-border)] pt-12">
            <div>
              <h3 className="text-3xl font-serif text-[var(--color-gold)] mb-2">325+</h3>
              <p className="text-sm uppercase tracking-wider text-[var(--color-text)]">Authentic Scents</p>
            </div>
            <div>
              <h3 className="text-3xl font-serif text-[var(--color-gold)] mb-2">100%</h3>
              <p className="text-sm uppercase tracking-wider text-[var(--color-text)]">Pure Oils</p>
            </div>
            <div>
              <h3 className="text-3xl font-serif text-[var(--color-gold)] mb-2">Nationwide</h3>
              <p className="text-sm uppercase tracking-wider text-[var(--color-text)]">Fast Delivery</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}