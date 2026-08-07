import Link from "next/link";
import { MapPin } from "lucide-react";

export default function VisitStoreCTA() {
  return (
    <section className="bg-[var(--color-cream)] border-y border-[var(--color-border)] py-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 border border-[var(--color-gold)] rounded-full mb-5">
          <MapPin className="h-5 w-5 text-[var(--color-gold)]" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-light text-[var(--color-text)] mb-4">
          Experience Our Fragrances in Person
        </h2>
        <div className="luxury-divider !my-4" />
        <p className="text-[var(--color-text-secondary)] mb-8 leading-relaxed max-w-lg mx-auto">
          Visit <strong className="text-[var(--color-text)]">Premium Perfume Store</strong> in
          the heart of Karachi&apos;s famous{" "}
          <strong className="text-[var(--color-text)]">Bottle Gali, Saddar</strong>. Test
          over 325 authentic perfume oils and find your signature scent.
        </p>
        <Link href="/store" className="btn-luxury btn-luxury-dark">
          Get Directions &amp; Hours
        </Link>
      </div>
    </section>
  );
}
