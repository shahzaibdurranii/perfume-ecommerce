import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Authenticity Guarantee — Premium Perfume Store",
  description:
    "We guarantee the authenticity of every perfume oil we sell. Sourced from globally recognized fragrance manufacturers.",
  alternates: { canonical: `${SITE_CONFIG.domain}/authenticity-guarantee` },
};

export default function AuthenticityGuaranteePage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Authenticity Guarantee" },
  ];

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
            Our Authenticity Guarantee
          </h1>
          <div className="luxury-divider" />
        </div>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-8">
          <p className="text-xl text-center font-serif text-[var(--color-text)]">
            At Premium Perfume Store, we take the purity and authenticity of our fragrances very seriously.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 !mt-16">
            <div>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">Direct Sourcing</h2>
              <p>
                The perfume industry is plagued by cheap counterfeits and diluted oils. We bypass the gray market entirely. 
                Every perfume oil (attar) we stock is sourced directly from internationally recognized, IFRA-compliant fragrance 
                manufacturing houses located in France, Switzerland, and Turkey (including industry leaders like Givaudan, 
                Firmenich, and Seluz).
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">No Dilution Policy</h2>
              <p>
                A common practice in local markets is to take a good quality oil and dilute it with cheap carrier oils 
                (like white oil or DPG) to increase profit margins. <strong>We strictly prohibit this.</strong> The oil you 
                purchase from us is 100% pure, undiluted fragrance concentrate, ensuring maximum longevity and the true 
                olfactory profile intended by the perfumer.
              </p>
            </div>
          </div>

          <div className="bg-[var(--color-cream)] p-8 mt-12 border border-[var(--color-border)] text-center">
            <h3 className="text-xl font-serif text-[var(--color-text)] mb-4">Shop with Confidence</h3>
            <p className="mb-6">
              When you purchase from Premium Perfume Store—whether online or at our physical shop in Bottle Gali—you are 
              guaranteed a premium, skin-safe, and authentic fragrance experience.
            </p>
            <Link href="/products" className="btn-luxury btn-luxury-dark">
              Explore Our Collection
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
