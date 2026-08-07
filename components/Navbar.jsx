"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { name: "Products", href: "/products" },
    { name: "Men's", href: "/mens" },
    { name: "Women's", href: "/womens" },
    { name: "Unisex", href: "/unisex" },
    { name: "Store", href: "/store" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-[var(--color-charcoal)] text-white z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-3">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logoonlyicon.png"
              alt="Premium Perfume Store"
              width={64}
              height={64}
              className="h-14 w-auto md:h-16"
              priority
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-7">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm tracking-wide text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/923322510815"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-[var(--color-whatsapp)] transition-colors"
              aria-label="Contact on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="hidden lg:inline">WhatsApp</span>
            </a>

            <button
              className="md:hidden block text-gray-300"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-[var(--color-charcoal)] text-white flex flex-col justify-center items-center space-y-7 z-40">
          <button
            className="absolute top-5 right-6 text-gray-400 hover:text-white"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-serif font-light text-gray-200 hover:text-[var(--color-gold)] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/923322510815"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white"
          >
            <MessageCircle size={18} />
            Order on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
