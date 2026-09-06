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
            At Premium Perfume Store, we take supplier transparency and the
            authenticity of our fragrance oils seriously.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 !mt-16">
            <div>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
                Direct Sourcing
              </h2>
              <p>
                We identify the supplier shown on each product page and source
                fragrance oils through established perfume trade channels.
                Product names containing TYPE or referencing a designer scent
                describe an impression or inspired-by composition; they are not
                claims that the item is an original designer bottle.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">
                No Dilution Policy
              </h2>
              <p>
                Concentration, carrier materials, and performance can vary by
                supplier and product. We do not promise a fixed longevity
                figure; ask us about the exact item, test it on skin where
                possible, and compare the product code and pack information
                before buying.
              </p>
            </div>
          </div>

          <div className="bg-[var(--color-cream)] p-8 mt-12 border border-[var(--color-border)] text-center">
            <h3 className="text-xl font-serif text-[var(--color-text)] mb-4">
              Shop with Confidence
            </h3>
            <p className="mb-6">
              When you purchase from Premium Perfume Store—whether online or at
              our physical shop in Bottle Gali—you are can ask questions about
              the supplier, product code, pack, and whether a fragrance is an
              impression before ordering.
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
