import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { SITE_CONFIG } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { slugify } from "@/lib/utils";
import { notFound } from "next/navigation";

// Generate static params for all designers (SSG)
export async function generateStaticParams() {
  const uniqueDesigners = [...new Set(products.map((p) => p.designer).filter(Boolean))];
  return uniqueDesigners.map((designer) => ({
    designer: slugify(designer),
  }));
}

export async function generateMetadata({ params }) {
  const { designer: designerSlug } = await params;
  
  // Find the original designer name
  const product = products.find((p) => p.designer && slugify(p.designer) === designerSlug);
  if (!product) return { title: "Brand Not Found" };
  
  const brandName = product.designer;
  
  return {
    title: `${brandName} Perfume Impressions in Karachi | Premium Perfume Store`,
    description: `Shop authentic ${brandName} perfume alternatives and fragrance oils in Bottle Gali, Saddar, Karachi. Browse our complete collection of ${brandName} scents.`,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/brands/${designerSlug}`,
    }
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
    (p) => p.designer && slugify(p.designer) === designerSlug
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

  return (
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
            Explore our curated collection of authentic perfume oils inspired by <strong>{brandName}</strong>. 
            Available at Premium Perfume Store in Bottle Gali, Saddar, Karachi.
          </p>
          <div className="mt-8 flex justify-center gap-4">
             <Link href="/store" className="btn-luxury">Visit Our Store</Link>
             <Link href="/brands" className="btn-luxury btn-luxury-dark">All Brands</Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {brandProducts.map((product) => (
            <ProductCard key={product.srNo} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
