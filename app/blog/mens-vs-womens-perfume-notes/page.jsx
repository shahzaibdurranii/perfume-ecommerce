import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "Men's vs Women's Perfume Notes Explained",
  description:
    "What's the difference between masculine and feminine fragrances? A guide to common perfume notes and why modern fragrances are increasingly unisex.",
  alternates: { canonical: `${SITE_CONFIG.domain}/blog/mens-vs-womens-perfume-notes` },
  openGraph: {
    title: "Men's vs Women's Perfume Notes Explained",
    description: "Understand the traditional differences and the modern shift towards unisex fragrances.",
    url: `${SITE_CONFIG.domain}/blog/mens-vs-womens-perfume-notes`,
  },
};

export default function MensVsWomensNotesPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Men's vs Women's Notes" },
  ];
  const schema = generateBlogPostingSchema({ 
    title: metadata.title, 
    description: metadata.description, 
    slug: "mens-vs-womens-perfume-notes", 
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
            Men's vs Women's Perfume Notes Explained
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">Published August 2026 &middot; 5 min read</p>
        </header>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>
            For decades, the fragrance industry has strictly categorized scents into "pour homme" (for men) and "pour femme" (for women). 
            But what actually makes a perfume masculine or feminine? At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store</Link>, 
            we believe fragrance is subjective, but understanding traditional note profiles can help you find your perfect scent.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Traditional Masculine Notes</h2>
          <p>
            Men's fragrances often focus on notes that convey freshness, earthiness, or warmth. 
            Historically, these were derived from shaving creams and barbershop scents.
          </p>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong>Woods:</strong> Cedar, sandalwood, and vetiver provide a solid, earthy foundation.</li>
            <li><strong>Spices:</strong> Black pepper, cardamom, and nutmeg add warmth and complexity.</li>
            <li><strong>Fougère (Fern):</strong> A classic masculine category blending lavender, oakmoss, and coumarin.</li>
            <li><strong>Leather & Tobacco:</strong> Deep, rich, and often associated with luxury and sophistication.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Traditional Feminine Notes</h2>
          <p>
            Women's fragrances have traditionally leaned towards sweeter, floral, and softer profiles.
          </p>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong>Florals:</strong> Rose, jasmine, lily-of-the-valley, and tuberose form the heart of many women's scents.</li>
            <li><strong>Fruity:</strong> Berries, peach, and plum add a sweet, playful touch.</li>
            <li><strong>Gourmand:</strong> Vanilla, caramel, and chocolate notes are incredibly popular for their cozy, edible quality.</li>
            <li><strong>Powdery:</strong> Iris and violet create a soft, cosmetic-like aura.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">The Rise of Unisex Fragrances</h2>
          <p>
            The line between men's and women's fragrances is increasingly blurred. Niche perfume houses were the first to 
            reject gender labels, focusing instead on the art of the scent itself. Ingredients like oud, citrus, and musk 
            are universally loved and form the basis of our popular <Link href="/products" className="text-[var(--color-gold)] hover:underline">Fragrance Collection</Link>.
          </p>
          <p>
            A woman can confidently wear a woody, spicy scent, just as a man can pull off a sophisticated rose-based fragrance. 
            The rule is simple: if you love how it smells on your skin, it's for you.
          </p>

          <div className="bg-[var(--color-cream)] p-6 mt-8 border border-[var(--color-border)]">
            <h3 className="text-xl font-serif text-[var(--color-text)] mb-3">Explore Our Collections</h3>
            <p className="mb-4">Whether you prefer traditional profiles or want to explore gender-neutral scents, we have authentic artisanal perfume oils.</p>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link href="/products" className="text-[var(--color-gold)] hover:underline">Explore All Products &rarr;</Link>
              <Link href="/brands" className="text-[var(--color-gold)] hover:underline">Shop by Brand</Link>
              <Link href="/store" className="text-[var(--color-gold)] hover:underline">Visit Store</Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
