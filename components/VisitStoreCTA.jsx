import Link from "next/link";
import { MapPin, BookOpen, ArrowRight, MessageCircle } from "lucide-react";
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

  const featuredGuides = [
    {
      title: "Attar vs Perfume: Which to Buy?",
      desc: "Longevity, projection, and formulation differences",
      href: "/blog/difference-between-attar-and-perfume",
    },
    {
      title: "Best Long-Lasting Perfumes for Karachi",
      desc: "Scents engineered to endure heat and humidity",
      href: "/blog/best-long-lasting-perfumes-karachi",
    },
    {
      title: "Why Bottle Gali is Famous for Perfumes",
      desc: "Karachi's legendary historic fragrance market",
      href: "/blog/why-bottle-gali-is-famous-for-perfumes",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {/* Card 1: Minimal Visit Our Shop */}
        <div className="bg-gradient-to-br from-[#1f3c2a] to-[#162c1f] text-white rounded-xl p-6 sm:p-7 border border-[#2c533b] flex flex-col justify-between shadow-sm relative overflow-hidden group">
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[var(--color-gold-light)] text-xs font-medium border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-gold-light)]" />
              <span>Flagship Location · Saddar, Karachi</span>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Visit Our Shop
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mt-1.5 leading-relaxed font-normal">
                Experience and sample <strong className="text-white font-medium">325+ authentic perfume oils</strong> and pure attars in person at <strong className="text-white font-medium">{name}</strong> in historic Bottle Gali.
              </p>
            </div>

            <div className="pt-1 text-xs text-gray-300/90 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Open Mon–Sat (11:00 AM – 9:00 PM)
              </span>
              <span>·</span>
              <span>Bottle Gali, Saddar</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 pt-5 mt-4 border-t border-white/10">
            <Link
              href="/store"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-gold)] hover:bg-[#996515] text-white text-xs font-semibold tracking-wide transition-colors"
            >
              <span>Store Location &amp; Directions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <a
              href={`https://wa.me/${whatsappNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/15 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[var(--color-whatsapp)]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Card 2: Minimal Fragrance & Buying Guides */}
        <div className="bg-white rounded-xl p-6 sm:p-7 border border-gray-200/90 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#1f3c2a] text-xs font-medium border border-emerald-100">
                <BookOpen className="w-3.5 h-3.5 text-[#1f3c2a]" />
                <span>Perfume Education</span>
              </div>

              <Link
                href="/blog"
                className="text-xs font-medium text-[#1f3c2a] hover:text-[var(--color-gold)] transition-colors inline-flex items-center gap-1"
              >
                <span>All Guides</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
                Fragrance Guides
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1.5 leading-relaxed font-normal">
                Expert tips on choosing notes, maximizing longevity, and discovering pure attars.
              </p>
            </div>

            {/* Quick guide items */}
            <div className="space-y-2 pt-1">
              {featuredGuides.map((guide, idx) => (
                <Link
                  key={idx}
                  href={guide.href}
                  className="group flex items-center justify-between p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100/80 border border-gray-150 transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-medium text-gray-900 group-hover:text-[#1f3c2a] transition-colors truncate">
                      {guide.title}
                    </p>
                    <p className="text-[11px] text-gray-500 truncate">
                      {guide.desc}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#1f3c2a] group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-gray-150 flex items-center justify-between text-xs text-gray-500">
            <span>Need advice before buying?</span>
            <Link
              href="/blog"
              className="font-medium text-[#1f3c2a] hover:text-[var(--color-gold)] transition-colors"
            >
              Browse 15+ Guides &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
