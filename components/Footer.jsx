import Link from "next/link";
import Image from "next/image";

export default function Footer({ initialSettings = null }) {
  const whatsappNum = initialSettings?.whatsappNumber || "923322510815";
  const addressText = initialSettings?.address || "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi, 74200, Pakistan";
  const storeTitle = initialSettings?.storeName || "Premium Perfume Store";

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "All Products", href: "/products" },
    { label: "Fragrance Directory (A-Z)", href: "/fragrance-directory" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Shop by Brand", href: "/brands" },
    { label: "Visit Our Store", href: "/store" },
    { label: "Track Your Order", href: "/track-order" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const resourceLinks = [
    { label: "Fragrance Directory (A-Z)", href: "/fragrance-directory" },
    { label: "Perfume Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Authenticity Guarantee", href: "/authenticity-guarantee" },
    { label: "Delivery Information", href: "/delivery-information" },
    { label: "Refund & Exchange Policy", href: "/refund-policy" },
    { label: "Bottle Gali Heritage", href: "/blog/why-bottle-gali-is-famous-for-perfumes" },
  ];

  const guideLinks = [
    { label: "Attar vs Perfume Guide", href: "/blog/difference-between-attar-and-perfume" },
    { label: "Fragrance Notes Guide", href: "/blog/top-fragrance-notes-and-what-they-mean" },
    { label: "Why Bottle Gali?", href: "/blog/why-bottle-gali-is-famous-for-perfumes" },
    { label: "How to Apply Perfume", href: "/blog/how-to-apply-perfume-properly" },
    { label: "Shop by Brand", href: "/brands" },
  ];

  return (
    <footer className="bg-[#1f3c2a] text-white mt-0 border-t border-[#2c533b]/60">
      {/* WhatsApp CTA strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">Order via WhatsApp</h3>
            <p className="text-sm text-gray-300 max-w-md">
              Browse our collection and send your order directly. Fast response guaranteed.
            </p>
          </div>
          <a
            href={`https://wa.me/${whatsappNum}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white hover:!bg-green-700 hover:!border-green-700 shrink-0"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/textonlylogo.png"
                alt={storeTitle}
                width={160}
                height={64}
                className="w-auto h-16"
                style={{ width: "auto" }}
              />
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed mb-3">
              Karachi&apos;s trusted destination for 325+ authentic perfume oils
              &amp; attar. Located in Bottle Gali, Saddar.
            </p>
            <p className="text-xs text-gray-400 whitespace-pre-line leading-relaxed">
              {addressText}
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://www.tiktok.com/@premiumperfumestore"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[var(--color-gold-light)] transition-colors text-sm"
                aria-label="Follow us on TikTok"
              >
                TikTok
              </a>
              <span className="text-gray-500">·</span>
              <a
                href={`https://wa.me/${whatsappNum}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[var(--color-gold-light)] transition-colors text-sm"
                aria-label="Contact on WhatsApp"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-gold-light)] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch={false} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-gold-light)] mb-4">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              {resourceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch={false} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-gold-light)] mb-4">
              Guides
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              {guideLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch={false} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Premium Perfume Store &mdash; Bottle
          Gali, Saddar, Karachi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
