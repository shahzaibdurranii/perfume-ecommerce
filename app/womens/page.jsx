import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Women's Perfume Price in Pakistan | Impressions & Attar",
  description:
    "Check women's perfume price in Pakistan for floral, fruity, oriental perfume oils, attar and designer impressions at Bottle Gali Saddar Karachi. Order via WhatsApp.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/womens`,
  },
  openGraph: {
    title: "Ladies Perfume Price in Pakistan | Original-Style Scents",
    description:
      "Browse women's perfume impressions and original-style fragrance oils in Karachi. Find long lasting scents for daily wear, gifting and weddings.",
    url: `${SITE_CONFIG.domain}/womens`,
  },
};

export default function WomensPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Women's Perfumes" },
  ];

  return (
    <div>
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/womens.jpg"
          alt="Women's perfume collection at Premium Perfume Store — elegant ladies' fragrances in Karachi"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Elegance Redefined
          </p>
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-white">
            Women&apos;s Collection
          </h1>
          <div className="luxury-divider !my-4" />
          <p className="text-gray-300 text-base md:text-lg">
            Captivating, timeless perfumes designed for the modern woman.
          </p>
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />
      <ProductGrid defaultCategory="women" />
      <VisitStoreCTA />

      <section className="bg-[var(--color-cream)] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
            Buy Authentic Women&apos;s Perfumes in Karachi
          </h2>
          <div className="luxury-divider !my-4" />
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
            Our women&apos;s perfume collection features exquisite fragrances
            ranging from delicate florals and sweet fruity notes to rich
            oriental and woody compositions. Each perfume oil in our collection
            is carefully sourced to deliver the same luxurious experience as the
            original designer fragrance — at a fraction of the price.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Whether you&apos;re shopping for yourself or searching for the
            perfect gift, visit{" "}
            <strong className="text-[var(--color-text)]">
              Premium Perfume Store
            </strong>{" "}
            in{" "}
            <strong className="text-[var(--color-text)]">
              Bottle Gali, Saddar, Karachi
            </strong>{" "}
            or order via WhatsApp for quick delivery across Pakistan.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
          Long Lasting Women&apos;s Perfume in Pakistan
        </h2>
        <p className="text-[var(--color-text-secondary)] leading-relaxed">
          If you are comparing women&apos;s perfume price in Pakistan, our{" "}
          <Link
            href="/long-lasting-perfume-women-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            long-lasting women&apos;s perfume guide
          </Link>{" "}
          covers floral, fruity, sweet, musk and designer-style options for
          office, daily wear, gifting and weddings. Buyers interested in a
          classic designer direction can browse the{" "}
          <Link
            href="/chanel-impression-clone-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Chanel impression and clone guide
          </Link>{" "}
          and compare real products such as Coco-style and Chanel 5-style oils.
          For a different sweet or modern profile, the{" "}
          <Link
            href="/best-lattafa-perfume-pakistan"
            className="text-[var(--color-gold)] hover:underline"
          >
            Lattafa perfume guide
          </Link>{" "}
          explains how to compare an impression with an original bottle.
        </p>
        <p className="text-[var(--color-text-secondary)] leading-relaxed mt-4">
          Longevity depends on skin, weather, application and concentration, so
          test the opening and dry-down where possible. Ask for the exact pack,
          company and current PKR price before nationwide delivery.
        </p>
      </section>
    </div>
  );
}
