import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "Best Designer Perfume Alternatives in Pakistan",
  description:
    "Love Creed Aventus or Baccarat Rouge but hate the price? Discover the best authentic perfume oil alternatives to high-end designer fragrances in Karachi.",
  alternates: { canonical: `${SITE_CONFIG.domain}/blog/best-designer-perfume-alternatives-karachi` },
  openGraph: {
    title: "Best Designer Perfume Alternatives in Pakistan",
    description: "Get the luxury scent without the luxury price tag with our premium perfume oils.",
    url: `${SITE_CONFIG.domain}/blog/best-designer-perfume-alternatives-karachi`,
  },
};

export default function DesignerAlternativesPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Designer Alternatives" },
  ];
  const schema = generateBlogPostingSchema({ 
    title: metadata.title, 
    description: metadata.description, 
    slug: "best-designer-perfume-alternatives-karachi", 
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
            Best Designer Perfume Alternatives in Pakistan
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">Published August 2026 &middot; 6 min read</p>
        </header>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>
            Designer and niche fragrances from houses like Creed, Tom Ford, and Maison Francis Kurkdjian are undeniably beautiful, 
            but with price tags often exceeding PKR 100,000 in Pakistan, they aren't accessible for everyday wear. 
            Fortunately, you don't have to compromise on quality. At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store</Link>, 
            we offer premium, highly concentrated perfume oils that perfectly capture the essence of these luxury scents.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">1. The Alternative to Creed Aventus</h2>
          <p>
            <strong>The Original:</strong> A legendary smoky, fruity fragrance dominated by pineapple, birch, and ambergris. (Price: ~PKR 120,000)<br/>
            <strong>Our Alternative:</strong> Our Aventus-inspired premium oil captures the iconic smoky-pineapple opening and the rich, woody dry-down with incredible accuracy and 10+ hours of longevity. 
            Perfect for the man who wants to command the room.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">2. The Alternative to Baccarat Rouge 540</h2>
          <p>
            <strong>The Original:</strong> A masterpiece of saffron, jasmine, amberwood, and fir resin. It's sweet, airy, and incredibly distinctive. (Price: ~PKR 140,000)<br/>
            <strong>Our Alternative:</strong> We source an exceptional oil interpretation that nails the "burnt sugar and cedar" DNA of the original. It projects beautifully and leaves a mesmerizing scent trail, just like MFK's creation. Ideal for <Link href="/products" className="text-[var(--color-gold)] hover:underline">unisex wear</Link>.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">3. The Alternative to Tom Ford Oud Wood</h2>
          <p>
            <strong>The Original:</strong> A refined, sophisticated blend of rare oud, rosewood, cardamom, and tonka bean. (Price: ~PKR 85,000)<br/>
            <strong>Our Alternative:</strong> Our Oud Wood oil avoids the harsh, synthetic oud notes found in cheap copies, offering instead the smooth, warm, and creamy woodiness that makes the Tom Ford original so beloved.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">4. The Alternative to YSL Black Opium</h2>
          <p>
            <strong>The Original:</strong> An addictive feminine fragrance featuring coffee, vanilla, and white flowers. (Price: ~PKR 45,000)<br/>
            <strong>Our Alternative:</strong> Our oil version delivers the same gourmand, coffee-vanilla hit with excellent staying power, making it the perfect choice for evening wear in our <Link href="/products" className="text-[var(--color-gold)] hover:underline">Fragrance Collection</Link>.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Why Choose Our Premium Oils?</h2>
          <p>
            Unlike cheap, watered-down sprays, our <Link href="/blog/budget-vs-luxury-perfume-oils" className="text-[var(--color-gold)] hover:underline">luxury perfume oils</Link> 
            are highly concentrated. They are formulated using high-grade ingredients that replicate the complex note pyramids of the original designer scents without the harsh alcohol opening.
          </p>
          <p>
            Ready to find your luxury alternative? Visit us in <Link href="/store" className="text-[var(--color-gold)] hover:underline">Bottle Gali, Saddar, Karachi</Link> 
            to test these amazing oils, or browse our <Link href="/products" className="text-[var(--color-gold)] hover:underline">full catalog online</Link>.
          </p>
        </div>
      </article>
    </main>
  );
}
