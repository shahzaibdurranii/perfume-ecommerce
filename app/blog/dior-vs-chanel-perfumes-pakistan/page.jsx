import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "Dior vs Chanel Perfumes in Pakistan — Which Brand is Better?",
  description:
    "Compare Dior and Chanel perfumes side by side. Dior Sauvage vs Bleu de Chanel, Miss Dior vs Coco Mademoiselle. Expert analysis from Premium Perfume Store, Bottle Gali, Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog/dior-vs-chanel-perfumes-pakistan`,
  },
  openGraph: {
    title: "Dior vs Chanel Perfumes — Complete Comparison | Premium Perfume Store",
    description: "Head-to-head comparison of Dior and Chanel fragrances available in Pakistan.",
    url: `${SITE_CONFIG.domain}/blog/dior-vs-chanel-perfumes-pakistan`,
  },
};

export default function DiorVsChanelPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Dior vs Chanel" },
  ];

  const schema = generateBlogPostingSchema({
    title: "Dior vs Chanel Perfumes in Pakistan — Which Brand is Better?",
    description: "Compare Dior and Chanel perfumes side by side. Expert analysis from Premium Perfume Store, Karachi.",
    slug: "dior-vs-chanel-perfumes-pakistan",
    datePublished: "2026-08-01",
  });

  return (
    <main className="bg-[var(--color-ivory)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumbs items={breadcrumbItems} />

      <article className="max-w-3xl mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3">Comparison Guide</p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mb-4">
            Dior vs Chanel Perfumes in Pakistan
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">
            Published August 2026 &middot; 8 min read
          </p>
        </header>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>
            When it comes to luxury perfumery, <strong className="text-[var(--color-text)]">Dior</strong> and <strong className="text-[var(--color-text)]">Chanel</strong> are two of the most iconic French fashion houses. Both brands produce world-class fragrances that have become cultural icons. At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store in Bottle Gali, Saddar, Karachi</Link>, we carry authentic perfume oils inspired by both houses, and customers often ask: <em>which brand is better?</em>
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">For Men: Dior Sauvage vs Bleu de Chanel</h2>
          <p>
            <strong className="text-[var(--color-text)]">Dior Sauvage</strong> is arguably the most popular men&apos;s fragrance in the world. It&apos;s a fresh, spicy, ambroxan-heavy scent that projects powerfully and lasts 8-10 hours. It&apos;s ideal for men who want a bold, confident, &ldquo;clean but masculine&rdquo; scent that works year-round.
          </p>
          <p>
            <strong className="text-[var(--color-text)]">Bleu de Chanel</strong> is more refined and versatile. It combines woody, citrus, and incense notes into a sophisticated, professional fragrance. It&apos;s slightly more subtle than Sauvage but equally long-lasting. It&apos;s the go-to for men who prefer understated elegance over bold projection.
          </p>
          <p><strong className="text-[var(--color-text)]">Our verdict:</strong> Choose Sauvage for impact and compliments. Choose Bleu de Chanel for versatility and sophistication. Both are available as authentic perfume oils at our <Link href="/products" className="text-[var(--color-gold)] hover:underline">products collection</Link>.</p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">For Women: Miss Dior vs Coco Mademoiselle</h2>
          <p>
            <strong className="text-[var(--color-text)]">Miss Dior</strong> is a floral-chypre fragrance that balances rose, peony, and fresh citrus with a warm, musky base. It&apos;s romantic, feminine, and perfect for everyday elegance.
          </p>
          <p>
            <strong className="text-[var(--color-text)]">Coco Mademoiselle</strong> by Chanel is a modern classic that blends orange, jasmine, and patchouli into a sophisticated, slightly oriental fragrance. It&apos;s bolder than Miss Dior and conveys confidence and luxury.
          </p>
          <p><strong className="text-[var(--color-text)]">Our verdict:</strong> Miss Dior for soft, romantic occasions. Coco Mademoiselle for professional settings and evening events. Explore both in our <Link href="/products" className="text-[var(--color-gold)] hover:underline">products collection</Link>.</p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Price Comparison in Pakistan</h2>
          <p>
            Full-size designer bottles from both brands typically range from PKR 25,000 to PKR 60,000+ in Pakistan. However, at Premium Perfume Store, you can experience the same fragrances as <strong className="text-[var(--color-text)]">authentic perfume oils</strong> at a fraction of the cost — with the same longevity and projection as the originals.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Where to Buy Authentic Dior & Chanel Perfumes in Karachi</h2>
          <p>
            Visit <strong>Premium Perfume Store</strong> at Shop No 12, Narain wal ji street, Lawyers chamber, <Link href="/store" className="text-[var(--color-gold)] hover:underline">Bottle Gali, Seari Quarters, Karachi</Link>. We carry authentic perfume oils from both Dior and Chanel, sourced directly from trusted manufacturers. You can test each fragrance in person or <a href="https://wa.me/923322510815" target="_blank" rel="noopener noreferrer" className="text-[var(--color-gold)] hover:underline">order via WhatsApp</a> for nationwide delivery.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
          <h3 className="text-lg font-serif text-[var(--color-text)] mb-4">Related Guides</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/blog/best-perfumes-for-men-in-pakistan" className="text-sm text-[var(--color-gold)] hover:underline">Best Men&apos;s Perfumes 2026</Link>
            <span className="text-[var(--color-border)]">&middot;</span>
            <Link href="/blog/best-perfumes-for-women-in-pakistan" className="text-sm text-[var(--color-gold)] hover:underline">Best Women&apos;s Perfumes 2026</Link>
            <span className="text-[var(--color-border)]">&middot;</span>
            <Link href="/blog/difference-between-attar-and-perfume" className="text-sm text-[var(--color-gold)] hover:underline">Attar vs Perfume</Link>
          </div>
        </div>
      </article>
    </main>
  );
}
