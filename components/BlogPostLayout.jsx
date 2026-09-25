import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generateBlogPostingSchema } from "@/lib/seo";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

/**
 * Shared layout for all blog posts.
 * Provides consistent styling, breadcrumbs, sidebar, and CTA.
 */
export default async function BlogPostLayout({
  title,
  description,
  slug,
  date,
  readTime,
  category,
  image,
  imageAlt,
  children,
  breadcrumbItems,
}) {
  let settings = null;
  try {
    settings = await getStoreSettingsAction();
  } catch {}

  const whatsappNum = settings?.whatsappNumber || "923322510815";
  const storeName = settings?.storeName || "Premium Perfume Store";

  const blogPostingSchema = generateBlogPostingSchema({
    title,
    description,
    slug,
    datePublished: date,
    image,
  });

  return (
    <main className="bg-[var(--color-ivory)] text-[var(--color-text)] pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingSchema),
        }}
      />
      <Breadcrumbs items={breadcrumbItems} />

      <article className="container mx-auto max-w-4xl px-6 py-8">
        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {category}
            </span>
            <span className="text-xs text-gray-400">•</span>
            <time className="text-xs text-gray-500" dateTime={date}>
              {new Date(date).toLocaleDateString("en-PK", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-500">{readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-black mb-6 leading-tight">
            {title}
          </h1>

          {/* Featured Image */}
          <div className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-gray prose-lg max-w-none mx-auto bg-white p-8 md:p-12 border border-[var(--color-border)] shadow-sm
          [&_h2]:text-2xl [&_h2]:font-serif [&_h2]:font-light [&_h2]:text-[var(--color-text)] [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:border-b [&_h2]:border-[var(--color-border)] [&_h2]:pb-2
          [&_h3]:text-xl [&_h3]:font-serif [&_h3]:text-[var(--color-text)] [&_h3]:mt-8 [&_h3]:mb-3
          [&_p]:text-[var(--color-text-secondary)] [&_p]:leading-relaxed [&_p]:mb-4
          [&_ul]:text-[var(--color-text-secondary)] [&_ul]:space-y-2 [&_ul]:mb-4 [&_ul]:ml-6 [&_ul]:list-disc
          [&_ol]:text-[var(--color-text-secondary)] [&_ol]:space-y-2 [&_ol]:mb-4 [&_ol]:ml-6 [&_ol]:list-decimal
          [&_strong]:text-[var(--color-text)] [&_strong]:font-medium
          [&_a]:text-[var(--color-gold)] [&_a]:underline [&_a]:hover:no-underline
          [&_blockquote]:border-l-4 [&_blockquote]:border-[var(--color-gold)] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[var(--color-text-muted)]
        ">
          {children}
        </div>

        {/* Author / Store Info */}
        <div className="mt-12 p-8 bg-[var(--color-cream)] rounded-none border border-[var(--color-border)] text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            <strong className="text-[var(--color-text)]">Written by the team at {storeName}</strong> —
            Karachi&apos;s trusted destination for authentic perfumes and attar,
            located in Bottle Gali, Saddar. Visit us or order via WhatsApp at{" "}
            <a href={`https://wa.me/${whatsappNum}`} target="_blank" rel="noopener noreferrer" className="text-[var(--color-gold)] hover:underline">
              +{whatsappNum}
            </a>
            .
          </p>
        </div>

        {/* Related Links */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link
            href="/products"
            className="btn-luxury"
          >
            Shop All Perfumes
          </Link>
          <Link
            href="/blog"
            className="btn-luxury btn-luxury-outline"
          >
            ← Back to Blog
          </Link>
          <Link
            href="/store"
            className="btn-luxury btn-luxury-outline"
          >
            Visit Our Store
          </Link>
        </div>
      </article>
    </main>
  );
}
