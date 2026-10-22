import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import {
  RotateCcw,
  ShieldCheck,
  Truck,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export const metadata = {
  title: "Refund & Exchange Policy — Premium Perfume Store",
  description:
    "Transparent 7-day refund and exchange policy for luxury perfume oils and attars in Pakistan. 100% damage replacement guarantee during courier transit.",
  alternates: { canonical: `${SITE_CONFIG.domain}/refund-policy` },
};

const DEFAULT_POLICY_CONTENT = `At Premium Perfume Store, Karachi, we take pride in delivering 100% authentic, luxury French & Arabian perfume oils, pure attars, and premium bottles. Every product is individually inspected and safely packed in protective bubble wrap before courier dispatch.

### 7-Day Exchange Window
We offer a 7-day exchange window from the date your package is marked delivered by the courier service.
• Fragrance bottles, attar vials, caps, and boxes must be completely unused, unswatched, and in their original packaging with factory seals intact.
• To initiate an exchange, provide your Order Number or receipt to our WhatsApp support team.

### Transit Damage & Leakage Guarantee (100% Free Replacement)
Glass flacons and pure fragrance oils are delicate. If your parcel arrives damaged or leaking:
1. Take a quick photo or video while unboxing your package.
2. Contact our WhatsApp support at +92 332 2510815 within 24 hours of delivery.
3. We will immediately dispatch a complimentary replacement bottle at zero extra courier charge, or issue an immediate refund if the item is out of stock.

### Non-Returnable Items (Hygiene & Fragrance Preservation)
Due to strict hygiene, cosmetic purity, and the nature of concentrated perfumery:
• Sprayed, opened, or sampled perfume bottles cannot be returned once the seal is broken or liquid has been dispensed.
• Custom-decanted attar blends or bespoke gift sets are final sale unless damaged during courier transit.

### In-Store Returns & Exchanges (Bottle Gali, Saddar)
Local Karachi customers are warmly invited to visit our physical flagship store for instant in-person inspection and exchange:
• Address: Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi 74200.
• Open Monday to Saturday: 11:00 AM – 9:30 PM.

### Refund Methods & Processing Speed
Approved refunds are processed within 2 to 3 business days via:
• Direct Bank Transfer (Meezan Bank, HBL, Bank Alfalah, etc.)
• JazzCash or Easypaisa mobile wallets.

Need assistance or have a question about your order? Chat with our team directly on WhatsApp (+92 332 2510815).`;

function PolicyContentRenderer({ content }) {
  const blocks = (content || DEFAULT_POLICY_CONTENT).split("\n\n");

  return (
    <div className="space-y-6 text-[var(--color-text-secondary)] leading-relaxed text-sm md:text-base">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Section Headings
        if (trimmed.startsWith("### ")) {
          const headingText = trimmed.replace("### ", "");
          return (
            <div key={idx} className="pt-4 border-t border-[var(--color-border)]/60 first:border-0 first:pt-0">
              <h2 className="text-xl md:text-2xl font-serif text-[var(--color-text)] font-normal flex items-center gap-2.5">
                <span className="w-1.5 h-4 bg-[var(--color-gold)] inline-block rounded-full"></span>
                <span>{headingText}</span>
              </h2>
            </div>
          );
        }

        // Bullet lists
        if (
          trimmed.includes("\n•") ||
          trimmed.includes("\n-") ||
          trimmed.startsWith("•") ||
          trimmed.startsWith("-")
        ) {
          const lines = trimmed.split("\n");
          return (
            <ul key={idx} className="space-y-2.5 pl-2 my-3">
              {lines.map((line, lIdx) => {
                const clean = line.replace(/^[•\-\*]\s*/, "").trim();
                if (!clean) return null;
                return (
                  <li key={lIdx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="text-[var(--color-gold)] shrink-0 mt-1"
                    />
                    <span>{renderInlineBold(clean)}</span>
                  </li>
                );
              })}
            </ul>
          );
        }

        // Numbered lists
        if (trimmed.match(/^[0-9]+\.\s/m)) {
          const lines = trimmed.split("\n");
          return (
            <ol key={idx} className="space-y-2.5 pl-2 my-3">
              {lines.map((line, lIdx) => {
                const clean = line.replace(/^[0-9]+\.\s*/, "").trim();
                if (!clean) return null;
                return (
                  <li key={lIdx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      {lIdx + 1}
                    </span>
                    <span>{renderInlineBold(clean)}</span>
                  </li>
                );
              })}
            </ol>
          );
        }

        // Standard paragraph
        return (
          <p key={idx} className="text-gray-600 leading-relaxed">
            {renderInlineBold(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

function renderInlineBold(text) {
  if (!text.includes("**")) return text;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default async function RefundPolicyPage() {
  const settings = await getStoreSettingsAction();
  const whatsappNum = settings?.whatsappNumber || "923322510815";
  const cleanWhatsapp = whatsappNum.replace(/[^0-9]/g, "");

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Refund & Exchange Policy" },
  ];

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen">
      <Breadcrumbs items={breadcrumbItems} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Page Hero Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-900 text-xs uppercase tracking-widest font-semibold rounded-full mb-4">
            <RotateCcw size={12} className="text-[var(--color-gold)]" />
            <span>Customer Protection &amp; Guarantees</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-4">
            Refund &amp; Exchange Policy
          </h1>

          <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto font-light">
            We want you to feel complete confidence when discovering your signature scent. Learn about our 7-day exchange terms and nationwide transit protection.
          </p>

          <div className="luxury-divider mt-6" />
        </div>

        {/* 3 Key Guarantees Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white p-5 border border-gray-200 rounded-xs shadow-2xs flex items-start gap-3.5">
            <div className="p-2.5 bg-amber-50 text-[var(--color-gold)] rounded-xs shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-1">
                7-Day Exchange
              </h3>
              <p className="text-xs text-gray-500 leading-snug">
                Exchange any unopened, sealed bottle within 7 calendar days.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 border border-gray-200 rounded-xs shadow-2xs flex items-start gap-3.5">
            <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xs shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-1">
                Zero-Leak Guarantee
              </h3>
              <p className="text-xs text-gray-500 leading-snug">
                Free instant replacement if courier transit causes breakage or leakage.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 border border-gray-200 rounded-xs shadow-2xs flex items-start gap-3.5">
            <div className="p-2.5 bg-blue-50 text-blue-700 rounded-xs shrink-0">
              <Building2 size={20} />
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-1">
                In-Store Swaps
              </h3>
              <p className="text-xs text-gray-500 leading-snug">
                Visit Bottle Gali Saddar for in-person testing &amp; direct exchange.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Content Container */}
        <div className="bg-white p-6 sm:p-10 border border-gray-200 rounded-xs shadow-sm space-y-8">
          <PolicyContentRenderer content={settings?.refundPolicy} />
        </div>

        {/* How to Initiate a Claim / Exchange Card */}
        <div className="mt-10 bg-[#161616] text-white p-6 sm:p-8 rounded-xs border border-amber-900/30">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] uppercase tracking-widest text-[var(--color-gold)] font-mono block">
                Instant Concierge Support
              </span>
              <h3 className="text-lg sm:text-xl font-serif font-light text-white">
                Need to exchange a bottle or report courier damage?
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                Send your Order Number and unboxing photo directly to our dedicated WhatsApp concierge team. We respond promptly during business hours.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                  "Hello! I have a question regarding an exchange/refund for my order from Premium Perfume Store."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors shadow-sm"
              >
                <WhatsAppIcon size={16} />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium uppercase tracking-wider rounded-xs transition-colors"
              >
                <span>Store Location</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footnote reassurance */}
        <div className="mt-8 text-center text-xs text-gray-400">
          <p>
            {settings?.storeName || "Premium Perfume Store"} &bull; {settings?.address || "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi 74200"}
          </p>
        </div>
      </div>
    </main>
  );
}
