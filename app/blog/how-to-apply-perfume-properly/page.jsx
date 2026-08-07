import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG, generateBlogPostingSchema } from "@/lib/seo";

export const metadata = {
  title: "How to Apply Perfume Oils & Attar Properly for Maximum Longevity",
  description:
    "Learn the correct way to apply perfume oils and attar. Tips on pulse points, moisturizing, and preventing stains on clothes. Expert advice from Premium Perfume Store.",
  alternates: { canonical: `${SITE_CONFIG.domain}/blog/how-to-apply-perfume-properly` },
  openGraph: {
    title: "How to Apply Perfume Oils Properly",
    description: "Maximize the longevity and projection of your perfume oils with these expert application tips.",
    url: `${SITE_CONFIG.domain}/blog/how-to-apply-perfume-properly`,
  },
};

export default function HowToApplyPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "How to Apply Perfume" },
  ];
  const schema = generateBlogPostingSchema({ 
    title: metadata.title, 
    description: metadata.description, 
    slug: "how-to-apply-perfume-properly", 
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
            How to Apply Perfume Oils & Attar Properly
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4">Published August 2026 &middot; 5 min read</p>
        </header>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6">
          <p>
            Perfume oils and attars behave differently than alcohol-based sprays. Because they don't have alcohol to quickly evaporate and push the scent into the air, they require a different application technique to achieve optimal projection and longevity. At <Link href="/store" className="text-[var(--color-gold)] hover:underline">Premium Perfume Store</Link>, we've spent years mastering the art of applying perfume oils.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">1. Apply to Pulse Points</h2>
          <p>
            Your pulse points emit body heat, which helps to activate and diffuse the perfume oil throughout the day. The most effective pulse points are:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Wrists:</strong> The classic application point. Just remember: dab, don't rub! Rubbing creates friction that can break down the delicate top notes of the fragrance.</li>
            <li><strong>Inner Elbows:</strong> A warmer spot than the wrists, perfect for extending the life of the scent.</li>
            <li><strong>Behind the Ears / Base of the Throat:</strong> Excellent for projecting the scent upwards so you and those near you can enjoy it.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">2. The "Moisturizer Trick"</h2>
          <p>
            Perfume oils bond best with well-hydrated skin. If you have dry skin, the oil will be absorbed quickly, reducing its longevity. Apply an unscented lotion or a light carrier oil (like jojoba oil) to your pulse points right after a shower, then apply your perfume oil over it. This creates a barrier that locks the fragrance in place for hours.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">3. Applying to Clothes: Proceed with Caution</h2>
          <p>
            Unlike alcohol sprays, pure perfume oils can stain fabrics, especially light-colored clothes. If you want to scent your clothes:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Dab a tiny amount of oil onto your palms.</li>
            <li>Rub your palms together quickly to warm and spread the oil.</li>
            <li>Lightly brush your palms over your clothes or through your hair.</li>
          </ul>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">4. Less is More</h2>
          <p>
            Because our <Link href="/products" className="text-[var(--color-gold)] hover:underline">premium perfume oils</Link> are highly concentrated, you only need a drop or two. Over-applying can overwhelm both you and the people around you. Start small—you can always reapply later!
          </p>

        </div>
      </article>
    </main>
  );
}
