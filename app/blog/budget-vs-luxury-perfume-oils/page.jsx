import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "Budget vs Luxury Perfume Oils in Pakistan",
  description:
    "Are luxury perfume oils worth the price? We compare cheap local attars with imported premium perfume oils available in Karachi.",
  alternates: { canonical: `${SITE_CONFIG.domain}/blog/budget-vs-luxury-perfume-oils` },
  openGraph: {
    title: "Budget vs Luxury Perfume Oils",
    description: "Understanding the difference in quality, longevity, and safety of perfume oils in Pakistan.",
    url: `${SITE_CONFIG.domain}/blog/budget-vs-luxury-perfume-oils`,
  },
};

export default function BudgetVsLuxuryPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Budget vs Luxury Oils" },
  ];
  const schema = generateBlogPostingSchema({ 
    title: metadata.title, 
    description: metadata.description, 
    slug: "budget-vs-luxury-perfume-oils", 
    datePublished: "2026-08-04" 
  });

  return (
    <main className="bg-[var(--color-ivory)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={breadcrumbItems} />
      <article className="max-w-3xl mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3">Buying Guide</p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mb-4">
            Budget vs Luxury Perfume Oils in Pakistan
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">Published August 2026 &middot; 7 min read</p>
        </header>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>
            When shopping for perfume oils (attar) in Karachi, you'll find a massive price discrepancy. You can buy a small bottle 
            on the street for PKR 200, or you can spend thousands at a specialized boutique. This leads to the obvious question: 
            <em>Is there a real difference, or are you just paying for the bottle?</em>
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">The Reality of Budget Oils (Under PKR 500)</h2>
          <p>
            Cheap, unbranded oils found in local markets are typically composed of very low-grade synthetic aroma chemicals 
            diluted heavily with cheap carrier oils like white oil (mineral oil) or DPG (Dipropylene Glycol).
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Scent Profile:</strong> They often have a harsh, chemical opening and a flat, one-dimensional dry-down.</li>
            <li><strong>Longevity:</strong> Very poor. They may smell strong for the first hour but vanish quickly.</li>
            <li><strong>Skin Safety:</strong> These oils are rarely tested for dermatological safety and can cause rashes or irritation.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">What Makes a Perfume Oil "Luxury"?</h2>
          <p>
            At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store</Link>, we only stock 
            premium grade oils sourced from international fragrance houses (like Givaudan, Firmenich, and Seluz). Here is what you 
            are actually paying for:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Complex Formulations:</strong> Luxury oils have distinct top, heart, and base notes that evolve beautifully over time, mimicking the original designer fragrances perfectly.</li>
            <li><strong>High-Quality Ingredients:</strong> They contain a higher percentage of natural absolutes and high-grade synthetics, avoiding the "chemical" smell.</li>
            <li><strong>Longevity & Projection:</strong> Premium oils are highly concentrated. A few drops will last 12-24 hours on the skin and days on clothing.</li>
            <li><strong>Skin Safe:</strong> Our oils comply with IFRA (International Fragrance Association) standards, ensuring they are safe for direct skin application.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">The Verdict: Are Luxury Oils Worth It?</h2>
          <p>
            Absolutely. While a luxury perfume oil costs more upfront than a budget alternative, you use significantly less product 
            per application due to its high concentration. Furthermore, the olfactory experience—the richness, depth, and 
            evolution of the scent—is incomparably better. 
          </p>
          <p>
            Experience the difference yourself. Visit our store in <Link href="/store" className="text-[var(--color-gold)] hover:underline">Bottle Gali, Saddar</Link> 
            to sample our premium collection, or browse our <Link href="/products" className="text-[var(--color-gold)] hover:underline">online catalog</Link>.
          </p>
        </div>
      </article>
    </main>
  );
}
