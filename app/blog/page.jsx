import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import prisma from "@/lib/prisma";
import { SITE_CONFIG } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = {
  title: "Perfume Blog | Fragrance Guides & Comparisons",
  description:
    "Read expert guides, comparisons, and tips on buying and wearing authentic perfume oils and attars in Pakistan.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/blog`,
  },
};

export default async function BlogIndexPage() {
  const dynamicPosts = await prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 100,
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      category: true,
      readTime: true,
      publishedAt: true,
    },
  });

  const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "Blog" }];

  const staticCategories = [
    {
      title: "Comparisons & Reviews",
      posts: [
        { title: "Dior vs Chanel Perfumes in Pakistan", href: "/blog/dior-vs-chanel-perfumes-pakistan", date: "August 2026" },
        { title: "Creed vs Tom Ford Perfumes", href: "/blog/creed-vs-tom-ford-comparison", date: "August 2026" },
        { title: "Attar vs Branded Perfume — Which to Buy?", href: "/blog/attar-vs-branded-perfume-which-to-buy", date: "July 2026" },
        { title: "Budget vs Luxury Perfume Oils", href: "/blog/budget-vs-luxury-perfume-oils", date: "August 2026" },
      ]
    },
    {
      title: "Buying Guides",
      posts: [
        { title: "Best Long-Lasting Perfumes for Karachi's Climate", href: "/blog/best-long-lasting-perfumes-karachi", date: "August 2026" },
        { title: "Best Designer Perfume Alternatives in Pakistan", href: "/blog/best-designer-perfume-alternatives-karachi", date: "August 2026" },
        { title: "Best Men's Perfumes in Pakistan", href: "/blog/best-perfumes-for-men-in-pakistan", date: "June 2026" },
        { title: "Best Women's Perfumes in Pakistan", href: "/blog/best-perfumes-for-women-in-pakistan", date: "June 2026" },
        { title: "How to Choose Authentic Perfumes", href: "/blog/how-to-choose-authentic-perfume-in-karachi", date: "May 2026" },
      ]
    },
    {
      title: "Fragrance Education",
      posts: [
        { title: "Men's vs Women's Perfume Notes Explained", href: "/blog/mens-vs-womens-perfume-notes", date: "August 2026" },
        { title: "How to Apply Perfume Properly", href: "/blog/how-to-apply-perfume-properly", date: "August 2026" },
        { title: "How to Store Perfume in Karachi's Climate", href: "/blog/how-to-store-perfume-karachi-climate", date: "August 2026" },
        { title: "Summer vs Winter Fragrance Notes", href: "/blog/summer-winter-fragrance-notes", date: "August 2026" },
        { title: "Top Fragrance Notes & What They Mean", href: "/blog/top-fragrance-notes-and-what-they-mean", date: "May 2026" },
        { title: "Difference Between Attar and Perfume", href: "/blog/difference-between-attar-and-perfume", date: "May 2026" },
        { title: "Why Bottle Gali is Famous for Perfumes", href: "/blog/why-bottle-gali-is-famous-for-perfumes", date: "April 2026" },
      ]
    }
  ];

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
            Education &amp; Inspiration
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
            Perfume Blog &amp; Guides
          </h1>
          <div className="luxury-divider" />
        </div>

        <div className="space-y-16">
          {/* Dynamic DB Articles */}
          {dynamicPosts.length > 0 && (
            <section>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] border-b border-[var(--color-border)] pb-3 mb-6">
                Latest Publications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dynamicPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group bg-white border border-[var(--color-border)] p-6 hover:border-[var(--color-gold)] transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] mb-2 uppercase tracking-wider">
                        <span>{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-medium text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-xs text-[var(--color-text-secondary)] mt-2 line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] text-[var(--color-gold)] font-medium">
                      Read Article &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Static Legacy Articles */}
          {staticCategories.map((category) => (
            <section key={category.title}>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] border-b border-[var(--color-border)] pb-3 mb-6">
                {category.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.posts.map((post) => (
                  <Link 
                    key={post.href} 
                    href={post.href}
                    className="group bg-white border border-[var(--color-border)] p-6 hover:border-[var(--color-gold)] transition-colors"
                  >
                    <p className="text-xs text-[var(--color-text-muted)] mb-2 uppercase tracking-wider">{post.date}</p>
                    <h3 className="text-lg font-medium text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
