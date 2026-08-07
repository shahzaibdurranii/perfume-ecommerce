import Link from "next/link";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "How to Order — Premium Perfume Store Karachi",
  description:
    "Order authentic perfumes via WhatsApp or visit our store in Bottle Gali, Saddar, Karachi. Cash on Delivery available nationwide. Simple, fast ordering process.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/checkout`,
  },
};

export default function CheckoutPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "How to Order" },
  ];

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
          Simple &amp; Fast
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mb-4">
          How to Order
        </h1>
        <div className="luxury-divider" />
        <p className="text-[var(--color-text-secondary)] mb-12 max-w-lg mx-auto">
          Ordering from Premium Perfume Store is simple. Choose your preferred method below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <a
            href="https://wa.me/923322510815?text=Hello%2C%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-card p-8 text-center hover:border-[var(--color-whatsapp)]"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 border border-[var(--color-whatsapp)] rounded-full mb-4">
              <MessageCircle className="w-6 h-6 text-[var(--color-whatsapp)]" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">
              Order via WhatsApp
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Browse products, tap &ldquo;Order on WhatsApp&rdquo; on any product page, and
              we&apos;ll handle the rest. Cash on Delivery available.
            </p>
          </a>

          <Link
            href="/store"
            className="luxury-card p-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 border border-[var(--color-gold)] rounded-full mb-4">
              <MapPin className="w-6 h-6 text-[var(--color-gold)]" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg font-semibold text-[var(--color-text)] mb-2">
              Visit Our Store
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi 74200. Test
              fragrances in person and purchase on the spot.
            </p>
          </Link>
        </div>

        <div className="text-center">
          <h3 className="text-lg font-serif font-light text-[var(--color-text)] mb-4">
            Need Help?
          </h3>
          <a
            href="tel:+923322510815"
            className="inline-flex items-center gap-2 text-[var(--color-gold)] hover:underline"
          >
            <Phone size={16} />
            +92 332 2510815
          </a>
        </div>
      </div>
    </main>
  );
}