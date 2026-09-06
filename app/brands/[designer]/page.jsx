import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { SITE_CONFIG, generateBreadcrumbSchema } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { slugify } from "@/lib/utils";
import { notFound } from "next/navigation";

// Generate static params for all designers (SSG)
export async function generateStaticParams() {
  const uniqueDesigners = [
    ...new Set(products.map((p) => p.designer).filter(Boolean)),
  ];
  return uniqueDesigners.map((designer) => ({
    designer: slugify(designer),
  }));
}

export async function generateMetadata({ params }) {
  const { designer: designerSlug } = await params;

  // Find the original designer name
  const product = products.find(
    (p) => p.designer && slugify(p.designer) === designerSlug,
  );
  if (!product) return { title: "Brand Not Found" };

  const brandName = product.designer;

  return {
    title: `${brandName} Perfume Impressions in Karachi | Premium Perfume Store`,
    description: `Shop authentic ${brandName} perfume alternatives and fragrance oils in Bottle Gali, Saddar, Karachi. Browse our complete collection of ${brandName} scents.`,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/brands/${designerSlug}`,
    },
  };
}

const ProductCard = ({ product }) => {
  return (
    <div className="relative bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
        <div className="relative w-full h-56">
          <Image
            src="/images/premium-perfumes.JPG"
            alt={`${product.items} by ${product.designer} — authentic perfume at Premium Perfume Store Karachi`}
            fill
            className="object-cover rounded-t-xl"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className="p-4 space-y-1 flex flex-col flex-1">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-gold)] font-medium">
            {product.company}
          </span>
          <h3 className="text-sm font-medium text-[var(--color-text)] mt-1">
            {product.items}
          </h3>
          <div className="flex-1" />
          <p className="text-xs text-[var(--color-text-muted)] mt-2">
            Pack: {product.pack}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default async function BrandPage({ params }) {
  const { designer: designerSlug } = await params;

  // Find products by this designer
  const brandProducts = products.filter(
    (p) => p.designer && slugify(p.designer) === designerSlug,
  );

  if (brandProducts.length === 0) {
    notFound();
  }

  const brandName = brandProducts[0].designer;

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Shop by Brand", href: "/brands" },
    { name: brandName },
  ];

  const brandSchema = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brandName,
    url: `${SITE_CONFIG.domain}/brands/${designerSlug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(brandSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
        }}
      />
      <main className="bg-[var(--color-ivory)] min-h-screen">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
              Designer Collection
            </p>
            <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
              {brandName}
            </h1>
            <div className="luxury-divider" />
            <p className="text-[var(--color-text-secondary)] mt-4 max-w-2xl mx-auto leading-relaxed">
              Explore our curated collection of authentic perfume oils inspired
              by <strong>{brandName}</strong>. Available at Premium Perfume
              Store in Bottle Gali, Saddar, Karachi.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/store" className="btn-luxury">
                Visit Our Store
              </Link>
              <Link href="/brands" className="btn-luxury btn-luxury-dark">
                All Brands
              </Link>
            </div>
          </div>

          <section className="max-w-4xl mx-auto mb-16 text-[var(--color-text-secondary)] leading-relaxed space-y-5">
            <h2 className="text-2xl font-serif font-light text-[var(--color-text)] text-center">
              {brandName} Perfume Price in Pakistan and Buying Guide
            </h2>
            <p>
              Looking for {brandName} perfume price in Pakistan? This collection
              brings together the {brandName} fragrance references currently
              listed by Premium Perfume Store in Bottle Gali, Saddar, Karachi.
              The range is selected for shoppers who want a familiar
              designer-style scent profile in perfume oil form, with options
              that can be tested in person before ordering. You can browse the
              product names below, check the available pack information, and
              contact us on WhatsApp for the current price in PKR for your
              preferred quantity.
            </p>
            <p>
              Pakistani perfume buyers often use the words original, impression,
              clone, and inspired by in different ways. A fragrance marked
              “TYPE” or “IL TYPE” is an impression-style oil made to capture the
              character of a known perfume; it is not a claim that the item is
              an original designer bottle. The product is genuine from the
              listed supplier, while the inspiration and concentration can
              differ from the retail fragrance. This distinction helps you
              compare value honestly when looking for a long lasting {brandName}{" "}
              impression, attar, or an affordable alternative for men or women.
            </p>
            <p>
              The best choice depends on how you plan to wear it. Fresh or
              lighter profiles are practical for Karachi daytime, work, and
              warmer months, while sweeter, woody, amber, and oud-led styles
              usually suit evenings, winter, weddings, and formal gatherings.
              Longevity and projection vary with skin, weather, application, and
              the oil concentration, so a small test on skin is the most
              reliable guide. If you are buying a {brandName} perfume online in
              Pakistan, ask about the exact pack, current availability, expected
              scent direction, and delivery before confirming your order.
            </p>
            <p>
              Popular searches such as best {brandName} perfume, {brandName}{" "}
              perfume for men, {brandName} perfume for women, and {brandName}{" "}
              impression price in Pakistan can lead to different products in
              this catalog. Compare the name, company, code, and pack shown on
              each product page rather than relying on a name alone. For help
              choosing between two fragrances, visit our Karachi store to sample
              them, or message Premium Perfume Store for a practical
              recommendation based on occasion, budget, and the kind of trail
              you prefer.
            </p>
            <p>
              When comparing the best {brandName} perfume in Pakistan, start
              with the product name and company rather than assuming that every
              similar name is the same formula. The most visible options from
              this brand in our current catalog include{" "}
              {brandProducts.slice(0, 4).map((product, index) => (
                <span key={product.slug}>
                  {index > 0 &&
                    (index === brandProducts.slice(0, 4).length - 1
                      ? " and "
                      : ", ")}
                  <Link
                    href={`/product/${product.slug}`}
                    className="text-[var(--color-gold)] hover:underline"
                  >
                    {product.items}
                  </Link>
                </span>
              ))}
              . Open each product page for its code, company, pack information,
              and the most useful {brandName} {""}price in Pakistan context
              before you order.
            </p>
            <p>
              Buyers searching for a cheap {brandName} perfume, a long lasting{" "}
              {brandName} perfume for men or women, or an {brandName} attar are
              usually comparing value rather than looking for the same packaging
              as a shopping-mall bottle. An impression can be the sensible
              option for daily wear, office use, travel, or gifting; the
              original designer perfume may be the better choice when bottle
              presentation, official retail sourcing, and the exact brand
              experience matter most. Ask about the difference before payment so
              the product you receive matches your expectation.
            </p>
            <p>
              Price in Pakistan changes with oil concentration, pack size,
              supplier, availability, and delivery location. The pack notation
              on this page is catalog information and should not be treated as a
              fixed retail quote for every order. For a current {brandName}{" "}
              perfume price in Pakistan, send the product name and preferred
              quantity on WhatsApp. We can confirm the available option and
              suggest a similar impression if your first choice is out of stock.
              Karachi customers can also visit Bottle Gali, Saddar, and test the
              opening and dry-down before deciding.
            </p>
          </section>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {brandProducts.map((product) => (
              <ProductCard key={product.srNo} product={product} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
