import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Wholesale Perfume Oils & Attar in Karachi",
  description:
    "Start your own perfume business. We supply premium wholesale perfume oils and attar across Pakistan. Based in Bottle Gali, Saddar, Karachi.",
  alternates: { canonical: `${SITE_CONFIG.domain}/wholesale-perfume-oils-karachi` },
};

export default async function WholesalePerfumeOilsPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Wholesale Perfume Oils" },
  ];

  let settings = null;
  try {
    settings = await getStoreSettingsAction();
  } catch {}

  const whatsappNum = settings?.whatsappNumber || "923322510815";

  return (
    <main>
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/hero1.jpg" // Using an existing image as placeholder
          alt="Wholesale Perfume Oils in Karachi"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            B2B & Bulk Orders
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">
            Wholesale Perfume Oils in Pakistan
          </h1>
          <div className="luxury-divider !my-4" />
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-8">
          <p className="text-center text-xl font-serif text-[var(--color-text)] mb-12">
            Are you looking to start your own fragrance brand or supply your existing retail store? 
            Premium Perfume Store is your trusted wholesale partner in Pakistan.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)]">Why Partner With Us?</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>
              <strong>Direct Importers:</strong> We source our concentrated perfume oils directly from the world's leading manufacturers (Givaudan, Firmenich, LUZI, Seluz, etc.), ensuring you get authentic products at competitive wholesale rates.
            </li>
            <li>
              <strong>Unmatched Variety:</strong> Access a catalog of over 325 designer and niche-inspired fragrance oils.
            </li>
            <li>
              <strong>Quality Assurance:</strong> We guarantee 100% pure, undiluted oils. Your customers will notice the difference in projection and longevity.
            </li>
            <li>
              <strong>Expert Guidance:</strong> Located in the heart of the perfume trade—Bottle Gali, Saddar—our experts can guide you on the best-selling scents for the Pakistani market.
            </li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-12">How to Order Wholesale</h2>
          <p>
            We supply businesses across Pakistan, from Karachi to Peshawar. Our wholesale pricing is tiered based on volume. 
            Whether you need 100 grams of a specific note or liters of a best-selling designer alternative, we can accommodate your needs.
          </p>

          <div className="bg-[var(--color-cream)] p-8 mt-12 border border-[var(--color-border)] text-center">
            <h3 className="text-xl font-serif text-[var(--color-text)] mb-4">Request a Wholesale Catalog</h3>
            <p className="mb-6">
              Contact our B2B team via WhatsApp to discuss minimum order quantities, pricing, and shipping logistics.
            </p>
            <a href={`https://wa.me/${whatsappNum}`} target="_blank" rel="noopener noreferrer" className="btn-luxury btn-luxury-dark">
              Message us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
