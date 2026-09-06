"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Shield,
  Truck,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import { slugify } from "@/lib/utils";

export default function ProductPageClient({ product, relatedProducts = [] }) {
  const [faqOpen, setFaqOpen] = useState(null);

  const handleOrderOnWhatsApp = () => {
    const phoneNumber = "923322510815";
    const message = `Hello, I'm interested in ordering this product:\n\n*Product:* ${product.items}\n*Designer:* ${product.designer}\n*Pack:* ${product.pack}\n\nPlease let me know how to proceed.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const faqs = [
    {
      question: `Is ${product.items} an original/authentic fragrance?`,
      answer: `${product.items} is a genuine perfume oil supplied by ${product.company}. If the name includes TYPE or refers to a designer fragrance, it should be understood as an impression or inspired-by composition rather than an original designer bottle. We can explain the scent profile and let you test it in store before purchase.`,
    },
    {
      question: "How can I order this perfume?",
      answer:
        "You can order via WhatsApp by clicking the green 'Order on WhatsApp' button above. Alternatively, visit our shop at Bottle Gali, Saddar, Karachi to test and purchase in person.",
    },
    {
      question: "Do you deliver across Pakistan?",
      answer:
        "Yes, we offer nationwide delivery across Pakistan via reliable courier services. Standard delivery takes 2-3 business days within Karachi and 3-5 business days to other cities.",
    },
    {
      question: "What is the return policy?",
      answer:
        "We accept returns within 3 days of delivery if the product is unused and in its original packaging. Contact us on WhatsApp for return requests.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Image */}
        <div className="relative w-full aspect-square overflow-hidden border border-[var(--color-border)]">
          <Image
            src="/images/premium-perfumes.JPG"
            alt={`${product.items} by ${product.designer} — authentic perfume oil at Premium Perfume Store, Bottle Gali, Saddar, Karachi`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-5">
          <div>
            <Link
              href={`/brands/${slugify(product.designer)}`}
              className="text-[var(--color-gold)] text-xs tracking-[0.2em] uppercase font-medium hover:underline"
            >
              {product.designer}
            </Link>
            <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)] mt-2">
              {product.items}
            </h1>
          </div>

          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Experience the captivating scent of{" "}
            <strong className="text-[var(--color-text)]">
              {product.items}
            </strong>{" "}
            by {product.designer}. This authentic perfume oil is sourced from{" "}
            <strong className="text-[var(--color-text)]">
              {product.company}
            </strong>{" "}
            and is available exclusively at Premium Perfume Store in Bottle
            Gali, Saddar, Karachi.
          </p>

          <hr className="border-[var(--color-border)]" />

          {/* Details */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">Company</span>
              <span className="font-medium text-[var(--color-text)]">
                {product.company}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">
                Product Code
              </span>
              <span className="font-medium text-[var(--color-text)]">
                {product.code}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-text-muted)]">
                Pack / Price
              </span>
              <span className="font-medium text-[var(--color-text)]">
                {product.pack}
              </span>
            </div>
            {product.itemsArabic && (
              <div className="flex justify-between">
                <span className="text-[var(--color-text-muted)]">
                  Arabic Name
                </span>
                <span
                  className="font-medium text-[var(--color-text)]"
                  dir="rtl"
                >
                  {product.itemsArabic}
                </span>
              </div>
            )}
          </div>

          <hr className="border-[var(--color-border)]" />

          {/* Trust signals */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { Icon: Shield, label: "100% Authentic" },
              { Icon: Truck, label: "Nationwide Delivery" },
              { Icon: Award, label: "Premium Quality" },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 py-3"
              >
                <Icon
                  className="h-5 w-5 text-[var(--color-gold)]"
                  strokeWidth={1.5}
                />
                <span className="text-xs text-[var(--color-text-secondary)]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <button
            onClick={handleOrderOnWhatsApp}
            className="w-full flex items-center justify-center bg-[var(--color-whatsapp)] text-white font-medium py-4 px-6 uppercase tracking-wider text-sm transition-colors hover:bg-green-700"
          >
            <MessageCircle size={18} className="mr-2" />
            Order on WhatsApp
          </button>

          <p className="text-xs text-[var(--color-text-muted)] text-center">
            Or visit us at Bottle Gali, Saddar, Karachi &middot;{" "}
            <a
              href="tel:+923322510815"
              className="text-[var(--color-gold)] hover:underline"
            >
              +92 332 2510815
            </a>
          </p>
        </div>
      </div>

      <section className="text-sm text-[var(--color-text-secondary)] leading-relaxed space-y-4">
        <h2 className="text-xl font-serif font-light text-[var(--color-text)]">
          {product.items} Price in Pakistan and Scent Guide
        </h2>
        <p>
          {product.items} is a {product.designer} fragrance reference supplied
          by {product.company} for shoppers looking for a practical perfume oil
          in Pakistan. The catalog pack and price information is shown above,
          while the final PKR amount depends on the selected quantity and
          current stock. For the latest {product.items} price in Pakistan,
          message us on WhatsApp before ordering so we can confirm the available
          pack, delivery, and total cost for your city.
        </p>
        <p>
          The name and “TYPE” wording used in this catalog should be understood
          clearly. This is a genuine perfume oil from the listed supplier, but
          it is an impression-style or inspired-by composition when it
          references a designer fragrance; it is not presented as an original
          designer bottle. That makes {product.items} a useful alternative for
          someone who wants the general character of a familiar scent at a more
          accessible perfume oil price. If you are comparing this with the
          original or another {product.designer} impression, test both on skin
          because the opening, dry-down, strength, and sweetness can differ.
        </p>
        <p>
          The scent profile and note balance can change with skin chemistry,
          temperature, and application. Apply a small amount to pulse points and
          allow it to settle before judging the dry-down. In Karachi heat, a
          lighter application is usually more comfortable for daytime, while a
          few controlled touches can suit evenings, gatherings, and formal
          occasions. Longevity and projection are individual rather than
          guaranteed figures: they depend on skin type, clothing, weather, and
          the concentration of the selected pack. Ask us for a recommendation if
          you need a {product.designer} perfume for men, women, or a unisex
          setting.
        </p>
        <p>
          A formal note pyramid is not published for every oil in this catalog,
          so notes such as citrus, floral, vanilla, musk, oud, or woods should
          not be treated as confirmed unless the product information says so.
          The reliable way to understand this scent is to compare its opening,
          middle stage, and dry-down on skin. This is especially important when
          searching for a {product.items} copy, clone, or inspired-by perfume in
          Pakistan because two oils with similar names can have different
          sweetness, smoothness, strength, and dry-down.
        </p>
        <p>
          Choose this fragrance when you value a recognizable scent direction,
          flexible perfume oil use, and the ability to compare options locally.
          You can visit Premium Perfume Store in Bottle Gali, Saddar, Karachi to
          sample it, or order nationwide through WhatsApp. We can also help you
          compare {product.items} with related {product.designer} impressions
          and suggest an option for office wear, daily use, weddings, gifting,
          or evening wear without overstating originality or longevity.
        </p>
        <p>
          Compared with another impression, this option may be preferable when
          its listed company, pack choice, scent direction, or price in Pakistan
          fits your needs. Compared with the original designer bottle, the value
          is in trying a perfume oil locally and paying for the fragrance
          experience rather than imported packaging. Ask for the latest stock
          and {product.items} price in Pakistan before ordering, and mention
          whether you want a long lasting perfume for men, women, or a unisex
          occasion so we can guide you honestly.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-20 max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-2 text-center">
          Frequently Asked Questions
        </h2>
        <div className="luxury-divider !mb-8" />
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[var(--color-border)] overflow-hidden"
            >
              <button
                onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                className="w-full flex justify-between items-center p-4 text-left hover:bg-[var(--color-cream)] transition-colors"
                aria-expanded={faqOpen === index}
              >
                <span className="font-medium text-sm text-[var(--color-text)] pr-4">
                  {faq.question}
                </span>
                {faqOpen === index ? (
                  <ChevronUp className="h-4 w-4 text-[var(--color-text-muted)] shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[var(--color-text-muted)] shrink-0" />
                )}
              </button>
              {faqOpen === index && (
                <div className="px-4 pb-4 text-[var(--color-text-secondary)] text-sm leading-relaxed border-t border-[var(--color-border-light)]">
                  <p className="pt-3">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-2 text-center">
            You May Also Like
          </h2>
          <div className="luxury-divider !mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {relatedProducts.map((relProduct) => (
              <Link
                key={relProduct.slug}
                href={`/product/${relProduct.slug}`}
                className="group luxury-card overflow-hidden"
              >
                <div className="relative w-full h-40">
                  <Image
                    src="/images/premium-perfumes.JPG"
                    alt={`${relProduct.items} — authentic perfume by ${relProduct.designer}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 16vw"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[10px] text-[var(--color-gold)] uppercase tracking-wider">
                    {relProduct.designer}
                  </p>
                  <h3 className="text-sm font-medium text-[var(--color-text)] truncate mt-0.5">
                    {relProduct.items}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Blog links */}
      <section className="mt-20 max-w-3xl mx-auto border-t border-[var(--color-border)] pt-12 pb-8">
        <h2 className="text-xl font-serif font-light text-[var(--color-text)] mb-6 text-center">
          Learn More About Perfumes
        </h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            {
              label: "Attar vs Perfume",
              href: "/blog/difference-between-attar-and-perfume",
            },
            {
              label: "Fragrance Notes Explained",
              href: "/blog/top-fragrance-notes-and-what-they-mean",
            },
            {
              label: "Authenticity Guide",
              href: "/blog/how-to-choose-authentic-perfume-in-karachi",
            },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
