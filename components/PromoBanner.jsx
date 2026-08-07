import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="relative w-full overflow-hidden my-16 max-w-7xl mx-auto border border-[var(--color-border)] bg-[var(--color-charcoal)]">
      <div className="flex flex-col justify-center items-center text-center text-white px-6 py-16 md:py-24">
        <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
          Exclusive Collection
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light mb-4 leading-tight max-w-2xl">
          Discover Your Signature Scent
        </h2>
        <div className="luxury-divider !my-5" />
        <p className="text-sm sm:text-base text-gray-400 mb-8 max-w-lg leading-relaxed">
          Explore our curated range of luxury perfume oils — crafted for
          elegance, passion, and unforgettable moments.
        </p>
        <Link href="/products" className="btn-luxury btn-luxury-gold">
          Browse All Perfumes
        </Link>
      </div>
    </section>
  );
}
