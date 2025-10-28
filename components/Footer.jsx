"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setStatus("sent");
    setEmail("");
    setTimeout(() => setStatus("idle"), 2500);
  }

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Mens", href: "/mens" },
    { label: "Womens", href: "/womens" },
    { label: "Unisex", href: "/unisex" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const supportLinks = [
    { label: "Shipping & Delivery", href: "/shipping" },
    { label: "Returns & Refunds", href: "/returns" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Careers", href: "/careers" },
  ];

  return (
    <footer className="bg-black text-white mt-16 border-t border-gray-800">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold">Join our newsletter</h3>
            <p className="text-sm text-gray-400 mt-1 max-w-xl">
              Get exclusive offers, new arrivals and fragrance tips — delivered
              straight to your inbox.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 w-full md:w-[480px]"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 rounded-full bg-[#0f0f0f] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <button
              type="submit"
              className="whitespace-nowrap bg-white text-black px-5 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition"
            >
              {status === "sent" ? "Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>

        {status === "sent" && (
          <p className="mt-4 text-sm text-green-400">
            Thanks — you're subscribed!
          </p>
        )}
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-2xl font-display font-semibold tracking-wide"
            >
              <img src="/images/textonlylogo.png" alt="logo" className="w-auto h-22 "/>
            </Link>
            <p className="text-sm text-gray-400 mt-3 max-w-[320px]">
              Curated luxury fragrances. Authentic products, fast delivery, and
              premium service.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gray-200">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-gray-200">
              Support
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {supportLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <div>© {new Date().getFullYear()} PERFUME — All rights reserved.</div>
         
        </div>
      </div>
    </footer>
  );
}
