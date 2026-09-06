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
  title: "Perfume Price in Pakistan | Original & Impression Perfumes Karachi",
  description:
    "Check perfume price in Pakistan for original-style scents, impressions, clone perfumes and attar at Premium Perfume Store, Bottle Gali Saddar Karachi. Buy for men, women and unisex wear via WhatsApp.",
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    title: "Perfume Price in Pakistan | Premium Perfume Store Karachi",
    description:
      "Compare original-style perfume oils, impressions, clone fragrances and attar for men and women in Karachi. Visit Bottle Gali Saddar or order across Pakistan.",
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
          <strong className="text-[var(--color-text)]">
            Bottle Gali, Saddar, Karachi
          </strong>
          . Browse our curated collection of over 325 premium scents from
          world-renowned designers including Dior, Chanel, Versace, Tom Ford,
          and many more. Whether you&apos;re looking for a{" "}
          <Link
            href="/mens"
            className="text-[var(--color-gold)] hover:underline"
          >
            bold men&apos;s fragrance
          </Link>
          , an{" "}
          <Link
            href="/womens"
            className="text-[var(--color-gold)] hover:underline"
          >
            elegant women&apos;s perfume
          </Link>
          , or a{" "}
          <Link
            href="/unisex"
            className="text-[var(--color-gold)] hover:underline"
          >
            versatile unisex scent
          </Link>
          , we have something for every taste and occasion.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-14 text-center">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
          Find the Right Perfume Price in Pakistan
        </h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          If you are comparing the best Lattafa perfume in Pakistan, start with
          our{" "}
          <Link
            href="/best-lattafa-perfume-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Lattafa perfume guide
          </Link>{" "}
          for oud, sweet and long-lasting options. Our{" "}
          <Link
            href="/best-rasasi-perfume-price-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Rasasi price guide
          </Link>{" "}
          helps compare fresh, Arabic and oud-style scents. Men looking for a
          long lasting perfume can compare the{" "}
          <Link
            href="/long-lasting-perfume-men-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            men&apos;s perfume collection
          </Link>
          , while women can browse the{" "}
          <Link
            href="/long-lasting-perfume-women-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            long-lasting women&apos;s perfume guide
          </Link>
          .
        </p>
        <p className="text-[var(--color-text-secondary)] leading-relaxed mt-4">
          For shoppers searching for a Chanel or Creed impression price in
          Pakistan, explore our{" "}
          <Link
            href="/chanel-impression-clone-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Chanel impression guide
          </Link>{" "}
          and{" "}
          <Link
            href="/creed-impression-price-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Creed impression guide
          </Link>
          . If you are unsure whether to buy an original bottle or a clone, read
          the{" "}
          <Link
            href="/original-vs-clone-perfume-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            original vs impression perfume guide
          </Link>
          . Traditional oud, musk and floral buyers can also compare the{" "}
          <Link
            href="/best-attar-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            best attar in Pakistan
          </Link>{" "}
          before ordering.
        </p>
      </section>

      <PerfumeSection title="Men's Perfumes" items={menPerfumes} href="/mens" />
      <PerfumeSection
        title="Women's Perfumes"
        items={womenPerfumes}
        href="/womens"
      />
      <PerfumeSection
        title="Unisex Perfumes"
        items={unisexPerfumes}
        href="/unisex"
      />

      <PromoBanner />
      <WhyChooseUs />
      <VisitStoreCTA />
      <HomepageSEOContent />
    </>
  );
}
