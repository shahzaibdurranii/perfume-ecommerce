import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export default async function VisitStoreCTA({ whatsappPhone = null, storeName = null }) {
  let whatsappNum = whatsappPhone;
  let name = storeName;

  if (!whatsappNum || !name) {
    try {
      const settings = await getStoreSettingsAction();
      if (!whatsappNum) whatsappNum = settings?.whatsappNumber;
      if (!name) name = settings?.storeName;
    } catch {}
  }

  whatsappNum = whatsappNum || "923322510815";
  name = name || "Premium Perfume Store";

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-[var(--color-charcoal)] text-white rounded-xs border border-[var(--color-gold)]/30 p-8 sm:p-12 text-center relative overflow-hidden shadow-xl scroll-reveal">
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-[var(--color-gold)]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[var(--color-gold)]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 border border-[var(--color-gold)]/50 rounded-full bg-black/40 text-[var(--color-gold)] mx-auto">
            <MapPin className="h-5 w-5" strokeWidth={1.5} />
          </div>

          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold)] font-medium">
            Flagship Experience
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-white leading-tight">
            Experience Our Fragrances in Person
          </h2>

          <div className="luxury-divider !my-4 !w-20 mx-auto" />

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl mx-auto font-light">
            Visit <strong className="text-white font-medium">{name}</strong> in the heart of Karachi&apos;s historic{" "}
            <strong className="text-[var(--color-gold-light)] font-medium">Bottle Gali, Saddar</strong>. Sample our extensive collection of 325+ authentic perfume oils and pure attars with our in-house fragrance experts.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/store"
              className="btn-luxury btn-luxury-gold inline-flex items-center gap-2 text-xs"
            >
              <span>Store Location &amp; Directions</span>
              <ArrowRight size={14} />
            </Link>

            <a
              href={`https://wa.me/${whatsappNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxury btn-luxury-outline !text-white !border-white/30 hover:!border-[var(--color-gold)] hover:!text-[var(--color-gold)] text-xs"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
