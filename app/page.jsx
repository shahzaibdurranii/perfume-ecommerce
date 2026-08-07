import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import PerfumeSection from "@/components/PerfumeSection";
import { products } from "@/data/products";
import PromoBanner from "@/components/PromoBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import HomepageSEOContent from "@/components/HomepageSEOContent";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title:
    "Premium Perfume Store | Buy Authentic Perfumes & Attar in Bottle Gali, Saddar, Karachi",
  description:
    "Shop 325+ authentic perfume oils, attar & branded fragrances at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Original scents from Dior, Chanel, Versace, Lattafa & more. Order via WhatsApp or visit our shop.",
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    title:
      "Premium Perfume Store — Authentic Perfumes in Bottle Gali, Saddar, Karachi",
    description:
      "Karachi's most trusted perfume shop with 325+ original fragrances. Located in the famous Bottle Gali, Saddar. Men's, women's & unisex collections available.",
    url: SITE_CONFIG.domain,
    type: "website",
  },
};

export default function Home() {
  const menPerfumes = products.slice(0, 20);
  const womenPerfumes = products.slice(20, 40);
  const unisexPerfumes = products.slice(40, 60);

  return (
    <>
      <HeroSection />
      <CategorySection />

      {/* SEO introductory section */}
      <section className="max-w-4xl mx-auto px-6 py-14 text-center">
        <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
          Welcome to Premium Perfume Store
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mb-5">
          Authentic Perfumes &amp; Attar in Karachi
        </h1>
        <div className="luxury-divider !my-5" />
        <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Your trusted destination for original perfume oils, attar, and branded
          fragrances in{" "}
          <strong className="text-[var(--color-text)]">Bottle Gali, Saddar, Karachi</strong>.
          Browse our curated collection of over 325 premium scents from
          world-renowned designers including Dior, Chanel, Versace, Tom Ford,
          and many more. Whether you&apos;re looking for a{" "}
          <Link href="/mens" className="text-[var(--color-gold)] hover:underline">
            bold men&apos;s fragrance
          </Link>
          , an{" "}
          <Link href="/womens" className="text-[var(--color-gold)] hover:underline">
            elegant women&apos;s perfume
          </Link>
          , or a{" "}
          <Link href="/unisex" className="text-[var(--color-gold)] hover:underline">
            versatile unisex scent
          </Link>
          , we have something for every taste and occasion.
        </p>
      </section>

      <PerfumeSection title="Men's Perfumes" items={menPerfumes} href="/mens" />
      <PerfumeSection title="Women's Perfumes" items={womenPerfumes} href="/womens" />
      <PerfumeSection title="Unisex Perfumes" items={unisexPerfumes} href="/unisex" />

      <PromoBanner />
      <WhyChooseUs />
      <VisitStoreCTA />
      <HomepageSEOContent />
    </>
  );
}
