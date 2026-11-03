import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";

function RecommendationList({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {products.map((product) => {
        const query = product.name ? product.name.replace(/\s+TYPE$/i, "").trim() : "";
        return (
          <Link
            key={product.slug || product.name}
            href={product.slug ? `/product/${product.slug}` : `/products?search=${encodeURIComponent(query)}`}
            prefetch={false}
            className="border border-[var(--color-border)] bg-white p-4 hover:border-[var(--color-gold)] transition-colors group"
          >
            <span className="text-xs uppercase tracking-wider text-[var(--color-gold)] group-hover:underline">
              Find in Catalog &rarr;
            </span>
            <h3 className="mt-1 font-serif text-lg text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {product.reason}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

export default function SEOLandingPage({ page }) {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: page.breadcrumb },
  ];

  return (
    <main className="bg-[var(--color-ivory)]">
      <section className="relative h-[42vh] min-h-[320px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src={page.image}
          alt={page.imageAlt}
          fill
          className="z-0 opacity-35 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Pakistan Perfume Guide
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">
            {page.heading}
          </h1>
          <div className="luxury-divider !my-4" />
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
            {page.subheading}
          </p>
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <article className="max-w-4xl mx-auto px-6 py-14">
        <section className="text-[var(--color-text-secondary)] leading-relaxed space-y-5">
          {page.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-3">
            Recommended perfumes to compare
          </h2>
          <div className="luxury-divider !mb-8" />
          <RecommendationList products={page.recommendations} />
        </section>

        {page.relatedLinks?.length > 0 && (
          <section className="mt-10 text-[var(--color-text-secondary)] leading-relaxed">
            <p>
              Continue comparing the wider collection through{" "}
              {page.relatedLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 &&
                    (index === page.relatedLinks.length - 1 ? " and " : ", ")}
                  <Link
                    href={link.href}
                    className="text-[var(--color-gold)] hover:underline"
                  >
                    {link.label}
                  </Link>
                </span>
              ))}
              .
            </p>
          </section>
        )}

        <section className="mt-12 text-[var(--color-text-secondary)] leading-relaxed space-y-5">
          {page.guidance.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="mt-12 border-t border-[var(--color-border)] pt-10">
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-6">
            Frequently asked questions
          </h2>
          <div className="space-y-5">
            {page.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-medium text-[var(--color-text)]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-[var(--color-text-secondary)] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link href="/products" className="btn-luxury btn-luxury-dark">
            Browse all perfume oils
          </Link>
        </div>
      </article>
    </main>
  );
}
