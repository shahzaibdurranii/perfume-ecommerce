import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-[var(--color-charcoal)]">
      <Image
        src="/images/hero1.jpg"
        alt="Premium Perfume Store — Authentic perfume oils and attar collection in Bottle Gali, Saddar, Karachi"
        fill
        className="object-cover opacity-40"
        priority
        sizes="100vw"
      />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-6 font-medium">
          Premium Perfume Oils &amp; Attar
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-white mb-6 leading-tight">
          The Art of
          <br />
          Fine Fragrance
        </h1>
        <div className="luxury-divider !my-6" />
        <p className="text-gray-300 text-base md:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
          325+ authentic perfume oils from the world&apos;s most celebrated
          designers. Experience luxury at Pakistan&apos;s most trusted perfume
          destination.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/products" className="btn-luxury btn-luxury-gold">
            Explore Collection
          </Link>
          <Link href="/store" className="btn-luxury btn-luxury-outline !text-white !border-white/30 hover:!border-[var(--color-gold)] hover:!text-[var(--color-gold)]">
            Visit Our Store
          </Link>
        </div>
      </div>
    </section>
  );
}
