import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { products } from "@/data/products";
import { SITE_CONFIG } from "@/lib/seo";
import { slugify } from "@/lib/utils";

export const metadata = {
  title: "Shop Perfumes by Brand — Dior, Chanel, Tom Ford & More",
  description:
    "Explore our complete list of designer perfume alternatives. Authentic fragrance oils inspired by Creed, Tom Ford, Chanel, Dior, and more.",
  alternates: { canonical: `${SITE_CONFIG.domain}/brands` },
};

export default function BrandsPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Shop by Brand" },
  ];

  // Extract unique brands and group products by brand
  const brandsObj = products.reduce((acc, product) => {
    const brand = product.designer;
    if (!acc[brand]) {
      acc[brand] = [];
    }
    acc[brand].push(product);
    return acc;
  }, {});

  const sortedBrands = Object.keys(brandsObj).sort();

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
            Designer Collections
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
            Shop by Brand
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4 max-w-2xl mx-auto">
            Explore our curated collection of authentic perfume oils inspired by the world's most prestigious fragrance houses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {sortedBrands.map((brand) => (
            <div key={brand} className="bg-white p-6 border border-[var(--color-border)] shadow-sm">
              <Link href={`/brands/${slugify(brand)}`}>
                <h2 className="text-xl font-serif font-light text-[var(--color-gold)] mb-4 border-b border-[var(--color-border)] pb-2 hover:underline">
                  {brand}
                </h2>
              </Link>
              <ul className="space-y-3">
                {brandsObj[brand].slice(0, 8).map((product) => (
                  <li key={product.srNo}>
                    <Link href={`/product/${product.slug}`} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:underline transition-colors block truncate">
                      {product.items}
                    </Link>
                  </li>
                ))}
                {brandsObj[brand].length > 8 && (
                  <li className="pt-2">
                    <Link href={`/brands/${slugify(brand)}`} className="text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-gold)] uppercase tracking-wider">
                      View {brandsObj[brand].length - 8} more &rarr;
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
