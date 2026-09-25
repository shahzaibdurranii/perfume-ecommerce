import Link from "next/link";
import { generateFAQSchema } from "@/lib/seo";
import { BookOpen, HelpCircle, MapPin, ChevronRight } from "lucide-react";

export default function HomepageSEOContent() {
  const faqs = [
    {
      question: "Where can I buy authentic perfume oils and attar in Karachi?",
      answer:
        "You can buy 100% authentic, high-grade concentrated perfume oils and pure traditional attars directly at Premium Perfume Store, located in Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi. We also ship nationwide across Pakistan with Cash on Delivery.",
    },
    {
      question: "What is the difference between designer impressions and traditional attar?",
      answer:
        "Traditional attar is distilled from natural organic botanicals, woods, and florals (such as pure Dehn Al Oud, Shamama, and Ruh Khus). Designer impression perfume oils are concentrated fragrance formulations masterfully crafted to replicate the scent profiles of world-renowned luxury fragrances (such as Creed, Tom Ford, and Chanel) with significantly higher longevity and projection.",
    },
    {
      question: "Why do concentrated perfume oils last longer in Pakistan's weather?",
      answer:
        "Standard designer sprays contain 70% to 80% alcohol, which evaporates rapidly in Pakistan's warm, humid climate. Concentrated perfume oils are completely alcohol-free; they bind naturally with the skin's lipid layer and release their aromatic notes steadily over 12 to 24+ hours without fading.",
    },
    {
      question: "Do you offer Cash on Delivery (COD) and WhatsApp ordering across Pakistan?",
      answer:
        "Yes. Customers in Karachi enjoy express delivery within 24–48 hours, and nationwide delivery across Lahore, Islamabad, Rawalpindi, Faisalabad, Peshawar, and all other cities takes 3–5 working days with reliable Cash on Delivery.",
    },
  ];

  const faqSchema = generateFAQSchema(faqs);

  const guides = [
    {
      title: "Lattafa Perfumes Guide",
      desc: "Top Arab sweet, spicy, and amber scents compared for longevity.",
      href: "/best-lattafa-perfume-pakistan",
    },
    {
      title: "Rasasi Price Guide",
      desc: "Fresh, aquatic, and royal Arabic fragrances ranked by value.",
      href: "/best-rasasi-perfume-price-pakistan",
    },
    {
      title: "Long-Lasting Men's Perfumes",
      desc: "Signature masculine scents engineered for high projection in Pakistan.",
      href: "/long-lasting-perfume-men-pakistan",
    },
    {
      title: "Long-Lasting Women's Scents",
      desc: "Captivating florals, vanillas, and elegant evening perfumes.",
      href: "/long-lasting-perfume-women-pakistan",
    },
    {
      title: "Chanel Impressions & Clones",
      desc: "Masterful impressions of iconic French designer perfumes.",
      href: "/chanel-impression-clone-pakistan",
    },
    {
      title: "Creed Impressions Guide",
      desc: "Compare luxury impressions of Aventus, Silver Mountain Water, and more.",
      href: "/creed-impression-price-pakistan",
    },
    {
      title: "Original vs. Impression Perfumes",
      desc: "Learn why pure concentrated perfume oils often outperform retail sprays.",
      href: "/original-vs-clone-perfume-pakistan",
    },
    {
      title: "Best Attar in Pakistan",
      desc: "Pure non-alcoholic botanical attars for daily wear, prayer, and gifting.",
      href: "/best-attar-pakistan",
    },
  ];

  return (
    <section className="bg-white border-t border-[var(--color-border)] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      {/* FAQ Schema for Rich Snippets in Google Search */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto scroll-reveal">
          <div className="inline-flex items-center gap-2 text-[var(--color-gold)] text-xs uppercase tracking-[0.25em] font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>The Connoisseur&apos;s Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            Authentic Perfumes &amp; Attar in Bottle Gali, Karachi
          </h2>
          <div className="luxury-divider !my-4 !w-20 mx-auto" />
          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mx-auto font-light">
            Welcome to <strong className="text-[var(--color-text)] font-semibold">Premium Perfume Store</strong>, Karachi&apos;s trusted destination for authentic perfume oils, pure attars, and luxury impressions in the historic{" "}
            <strong className="text-[var(--color-text)] font-semibold">Bottle Gali, Saddar</strong>.
          </p>
        </div>

        {/* 2-Column Editorial Grid: Heritage & Scent Buying Guides */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Heritage & Store Story */}
          <div className="lg:col-span-5 bg-[var(--color-cream-light)] border border-[var(--color-border)] p-6 sm:p-8 rounded-xs space-y-5 scroll-reveal">
            <div className="flex items-center gap-2 text-[var(--color-gold)] text-xs uppercase tracking-widest font-semibold">
              <MapPin size={15} />
              <span>Historic Bottle Gali Heritage</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl text-[var(--color-text)] font-normal leading-snug">
              Over 325 Artisanal Essences Sourced From World Masters
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
              Whether you are looking for a{" "}
              <Link href="/products" className="text-[var(--color-gold)] hover:underline font-medium">
                bold men&apos;s fragrance
              </Link>
              , an{" "}
              <Link href="/products" className="text-[var(--color-gold)] hover:underline font-medium">
                enchanting women&apos;s floral
              </Link>
              , or a{" "}
              <Link href="/products" className="text-[var(--color-gold)] hover:underline font-medium">
                versatile unisex scent
              </Link>
              , our fragrance library spans world-renowned designers and oriental artisans.
            </p>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
              We serve discerning retail customers seeking signature scents as well as{" "}
              <Link href="/wholesale-perfume-oils-karachi" className="text-[var(--color-gold)] hover:underline font-medium">
                wholesale partners
              </Link>{" "}
              launching private perfume labels across Pakistan with custom packaging and glass bottles.
            </p>
            <div className="pt-2">
              <Link
                href="/store"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors"
              >
                <span>Visit Our Saddar Karachi Store</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Buying & Price Guides */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <div className="flex items-center gap-2 text-[var(--color-gold)] text-xs uppercase tracking-widest font-semibold">
                <BookOpen size={15} />
                <span>Perfume Price &amp; Scent Guides</span>
              </div>
              <span className="text-[11px] text-[var(--color-text-muted)]">8 In-Depth Guides</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 scroll-reveal-group">
              {guides.map((guide, idx) => (
                <Link
                  key={idx}
                  href={guide.href}
                  className="group p-4 bg-white border border-[var(--color-border)] hover:border-[var(--color-gold)] rounded-xs transition-all duration-200 hover:shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-serif text-sm font-medium text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-1">
                      {guide.title}
                    </h4>
                    <p className="text-[11px] text-[var(--color-text-secondary)] mt-1 line-clamp-2 leading-relaxed font-light">
                      {guide.desc}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] uppercase tracking-wider text-[var(--color-gold)] font-semibold">
                    <span>Read Guide</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Structured Frequently Asked Questions */}
        <div className="pt-6 border-t border-[var(--color-border)]">
          <div className="text-center mb-10 max-w-2xl mx-auto scroll-reveal">
            <div className="inline-flex items-center gap-2 text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Customer Inquiries</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-[var(--color-text)]">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              Everything you need to know about authentic perfume oils, ordering, and delivery in Pakistan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 scroll-reveal-group">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[var(--color-cream-light)] p-6 border border-[var(--color-border)] rounded-xs space-y-2 hover:border-[var(--color-gold)]/50 transition-colors"
              >
                <h4 className="font-serif text-base font-medium text-[var(--color-text)] leading-snug">
                  {faq.question}
                </h4>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed font-light">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--color-gold)] hover:text-black font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Explore All FAQs</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
