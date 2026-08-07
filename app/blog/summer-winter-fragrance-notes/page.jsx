import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "Summer vs Winter Fragrance Notes — A Guide to Seasonal Scents",
  description:
    "Why some perfumes smell great in winter but terrible in summer. A guide to choosing the right fragrance notes for the season.",
  alternates: { canonical: `${SITE_CONFIG.domain}/blog/summer-winter-fragrance-notes` },
  openGraph: {
    title: "Summer vs Winter Fragrance Notes",
    description: "Learn how to match your perfume to the season.",
    url: `${SITE_CONFIG.domain}/blog/summer-winter-fragrance-notes`,
  },
};

export default function SummerWinterNotesPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Seasonal Fragrance Notes" },
  ];
  const schema = generateBlogPostingSchema({ 
    title: metadata.title, 
    description: metadata.description, 
    slug: "summer-winter-fragrance-notes", 
    datePublished: "2026-08-04" 
  });

  return (
    <main className="bg-[var(--color-ivory)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={breadcrumbItems} />
      <article className="max-w-3xl mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3">Fragrance Guide</p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mb-4">
            Summer vs Winter Fragrance Notes
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">Published August 2026 &middot; 5 min read</p>
        </header>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>
            Have you ever worn a perfume that you loved, only to find it cloying and suffocating a few months later? Or conversely, a scent that completely disappeared into thin air? The reason is temperature. Heat amplifies fragrance notes, while cold suppresses them. At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store</Link>, we always advise our clients to build a seasonal fragrance wardrobe.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Summer Fragrance Notes: Light & Fresh</h2>
          <p>
            In the scorching heat of a Karachi summer, you want a fragrance that cuts through the humidity without overwhelming you or those around you. 
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Citrus:</strong> Lemon, bergamot, mandarin, and grapefruit. These notes are highly volatile, meaning they evaporate quickly and provide a refreshing, cooling blast.</li>
            <li><strong>Aquatic/Marine:</strong> Synthetic notes (like Calone) that smell like the ocean, sea salt, or fresh rain.</li>
            <li><strong>Green & Herbal:</strong> Mint, basil, and cut grass.</li>
            <li><strong>Light Florals:</strong> Neroli, orange blossom, and jasmine (in lighter concentrations).</li>
          </ul>
          <p>
            <em>Pro Tip:</em> Because these notes evaporate quickly in the heat, we recommend choosing <Link href="/blog/best-long-lasting-perfumes-karachi" className="text-[var(--color-gold)] hover:underline">highly concentrated perfume oils</Link> rather than alcohol-based sprays for summer wear to improve longevity.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Winter Fragrance Notes: Rich & Warm</h2>
          <p>
            When the temperature drops, the lack of body heat means fragrances project less. This is the perfect time to bring out the "heavy hitters" — complex, dense notes that would be suffocating in July but are incredibly cozy in December.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Woods & Resins:</strong> Sandalwood, cedar, oud, amber, and frankincense.</li>
            <li><strong>Spices:</strong> Cinnamon, clove, nutmeg, and cardamom.</li>
            <li><strong>Gourmand:</strong> Vanilla, chocolate, coffee, and tonka bean.</li>
            <li><strong>Leather & Tobacco:</strong> Deep, masculine, and sophisticated notes that require cold air to truly shine.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Transitional Scents (Spring & Autumn)</h2>
          <p>
            For the months where the weather is unpredictable, look for "chypre" fragrances (citrus top notes with an oakmoss/patchouli base) or balanced fougères. They offer the freshness needed for warm afternoons and the depth required for cool evenings.
          </p>
        </div>
      </article>
    </main>
  );
}
