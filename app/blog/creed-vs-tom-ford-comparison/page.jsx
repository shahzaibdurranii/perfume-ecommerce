import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "Creed vs Tom Ford Perfumes — Luxury Fragrance Comparison",
  description:
    "Creed Aventus vs Tom Ford Oud Wood, Tuscan Leather vs Viking. Compare two of the world's most prestigious perfume houses. Available at Premium Perfume Store, Karachi.",
  alternates: { canonical: `${SITE_CONFIG.domain}/blog/creed-vs-tom-ford-comparison` },
  openGraph: {
    title: "Creed vs Tom Ford — Which Luxury House Wins?",
    description: "Head-to-head comparison of Creed and Tom Ford fragrances available in Karachi.",
    url: `${SITE_CONFIG.domain}/blog/creed-vs-tom-ford-comparison`,
  },
};

export default function CreedVsTomFordPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Creed vs Tom Ford" },
  ];
  const schema = generateBlogPostingSchema({ title: metadata.title, description: metadata.description, slug: "creed-vs-tom-ford-comparison", datePublished: "2026-08-01" });

  return (
    <main className="bg-[var(--color-ivory)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={breadcrumbItems} />
      <article className="max-w-3xl mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3">Comparison Guide</p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mb-4">Creed vs Tom Ford Perfumes</h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">Published August 2026 &middot; 7 min read</p>
        </header>
        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>Two names that define ultra-luxury in perfumery: <strong className="text-[var(--color-text)]">Creed</strong> and <strong className="text-[var(--color-text)]">Tom Ford</strong>. Both houses command premium prices and fierce brand loyalty. At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store in Bottle Gali, Karachi</Link>, we carry authentic perfume oils inspired by both brands.</p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Creed Aventus vs Tom Ford Oud Wood</h2>
          <p><strong className="text-[var(--color-text)]">Creed Aventus</strong> is the king of niche fragrances — a smoky, fruity, woody masterpiece with pineapple, birch, and ambergris notes. It projects powerfully and lasts 10+ hours. It&apos;s the fragrance men wear when they want to be remembered.</p>
          <p><strong className="text-[var(--color-text)]">Tom Ford Oud Wood</strong> takes a completely different approach — it&apos;s warm, exotic, and refined. Oud, rosewood, cardamom, and tonka bean create a sophisticated Middle Eastern-inspired scent. It&apos;s quieter than Aventus but equally luxurious.</p>
          <p><strong className="text-[var(--color-text)]">Our verdict:</strong> Aventus for bold, powerful statements. Oud Wood for refined, intimate luxury. Both suit different moods and occasions.</p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Tom Ford Tuscan Leather vs Creed Viking</h2>
          <p><strong className="text-[var(--color-text)]">Tuscan Leather</strong> is raw, animalic, and unapologetic — leather, raspberry, saffron, and suede create a scent that&apos;s not for the faint-hearted. It&apos;s a statement fragrance for cold weather and evening events.</p>
          <p><strong className="text-[var(--color-text)]">Creed Viking</strong> is a fresh, spicy fragrance built around bergamot, pink pepper, lavender, and sandalwood. It&apos;s more wearable and versatile than Tuscan Leather, with excellent longevity.</p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Price in Pakistan</h2>
          <p>Full bottles from Creed typically cost PKR 60,000–150,000+, while Tom Ford Private Blend ranges from PKR 40,000–80,000. Our authentic perfume oils offer the same olfactory experience at significantly more accessible prices. Browse our <Link href="/products" className="text-[var(--color-gold)] hover:underline">complete collection</Link> or <a href="https://wa.me/923322510815" target="_blank" rel="noopener noreferrer" className="text-[var(--color-gold)] hover:underline">contact us on WhatsApp</a>.</p>
        </div>
        <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
          <h3 className="text-lg font-serif text-[var(--color-text)] mb-4">Related Guides</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/blog/dior-vs-chanel-perfumes-pakistan" className="text-sm text-[var(--color-gold)] hover:underline">Dior vs Chanel</Link>
            <span className="text-[var(--color-border)]">&middot;</span>
            <Link href="/blog/best-long-lasting-perfumes-karachi" className="text-sm text-[var(--color-gold)] hover:underline">Best Long-Lasting Perfumes</Link>
            <span className="text-[var(--color-border)]">&middot;</span>
            <Link href="/blog/budget-vs-luxury-perfume-oils" className="text-sm text-[var(--color-gold)] hover:underline">Budget vs Luxury Oils</Link>
          </div>
        </div>
      </article>
    </main>
  );
}
