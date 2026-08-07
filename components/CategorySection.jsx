import Link from "next/link";
import Image from "next/image";

export default function CategorySection() {
  const categories = [
    {
      name: "Men's Collection",
      subtitle: "Bold & Refined",
      image: "/images/mens.jpg",
      href: "/mens",
    },
    {
      name: "Women's Collection",
      subtitle: "Elegant & Captivating",
      image: "/images/womens.jpg",
      href: "/womens",
    },
    {
      name: "Unisex Collection",
      subtitle: "Versatile & Modern",
      image: "/images/unisex.jpg",
      href: "/unisex",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3 font-medium">
          Curated Collections
        </p>
        <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
          Shop by Category
        </h2>
        <div className="luxury-divider" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="group relative overflow-hidden h-72 md:h-80 block"
          >
            <Image
              src={cat.image}
              alt={`${cat.name} — authentic perfumes at Premium Perfume Store Karachi`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-[var(--color-gold-light)] text-xs tracking-[0.2em] uppercase mb-1">
                {cat.subtitle}
              </p>
              <h3 className="text-xl md:text-2xl font-serif font-light">
                {cat.name}
              </h3>
              <div className="mt-3 flex items-center gap-2 text-sm text-white/80 group-hover:text-[var(--color-gold-light)] transition-colors">
                <span>Discover</span>
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
