import Link from "next/link";
import { generateFAQSchema } from "@/lib/seo";
import { ChevronDown, HelpCircle, BookOpen } from "lucide-react";

export default function HomepageSEOContent() {
  const faqs = [
    {
      question: "Where can I buy authentic perfume oils and attar in Karachi?",
      answer:
        "You can buy 100% authentic, high-grade concentrated perfume oils and pure traditional attars directly at Premium Perfume Store, located in Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi. We also ship nationwide across Pakistan after advance payment confirmation.",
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
      question: "How do payment and WhatsApp ordering work across Pakistan?",
      answer:
        "We confirm product availability on WhatsApp first. Customers then pay the full amount in advance by bank transfer and share the receipt before dispatch. Karachi delivery takes 24–48 hours, while Lahore, Islamabad, Rawalpindi, Faisalabad, Peshawar, and other cities take 3–5 working days.",
    },
  ];

  const faqSchema = generateFAQSchema(faqs);

  const guides = [
    { title: "Lattafa Guide", href: "/best-lattafa-perfume-pakistan" },
    { title: "Rasasi Guide", href: "/best-rasasi-perfume-price-pakistan" },
    { title: "Men's Long-Lasting", href: "/long-lasting-perfume-men-pakistan" },
    { title: "Women's Fragrances", href: "/long-lasting-perfume-women-pakistan" },
    { title: "Chanel Impressions", href: "/chanel-impression-clone-pakistan" },
    { title: "Creed Impressions", href: "/creed-impression-price-pakistan" },
    { title: "Original vs Clone", href: "/original-vs-clone-perfume-pakistan" },
    { title: "Pure Attar Guide", href: "/best-attar-pakistan" },
  ];

  return (
    <section className="bg-white border-t border-gray-150 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      {/* FAQ Schema for Rich Snippets in Google Search (Preserves 100% SEO Rank) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto space-y-7 sm:space-y-10">
        {/* Minimal FAQ Section */}
        <div>
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a] inline-flex items-center gap-1.5 mb-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Customer Inquiries</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group border border-gray-200 rounded-lg p-4 bg-gray-50/50 hover:bg-white transition-colors cursor-pointer"
              >
                <summary className="flex items-center justify-between text-sm font-semibold text-gray-900 list-none">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform duration-200 shrink-0 ml-2" />
                </summary>
                <p className="text-xs text-gray-600 mt-2.5 leading-relaxed font-normal pt-2 border-t border-gray-150">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link
              href="/faq"
              className="text-xs font-semibold text-[#1f3c2a] hover:text-[var(--color-gold)] transition-colors inline-flex items-center gap-1"
            >
              <span>View All Questions</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Minimal Heritage & Fragrance Guide Links */}
        <div className="pt-6 border-t border-gray-150 text-center space-y-3">
          <p className="text-xs text-gray-500 max-w-2xl mx-auto leading-relaxed">
            <strong className="text-gray-900 font-medium">Premium Perfume Store</strong> — Karachi&apos;s trusted destination for 325+ authentic perfume oils, pure attars, and luxury impressions in historic{" "}
            <Link href="/store" className="text-[#1f3c2a] hover:underline font-medium">
              Bottle Gali, Saddar
            </Link>
            . We also support{" "}
            <Link href="/wholesale-perfume-oils-karachi" className="text-[#1f3c2a] hover:underline font-medium">
              wholesale fragrance partners
            </Link>{" "}
            across Pakistan.
          </p>

          {/* Clean Pill Tags for In-Depth Guides */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mr-1 inline-flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#1f3c2a]" />
              <span>Guides:</span>
            </span>
            {guides.map((guide, idx) => (
              <Link
                key={idx}
                href={guide.href}
                className="text-[11px] px-2.5 py-1 rounded-full bg-gray-100 hover:bg-[#1f3c2a] text-gray-700 hover:text-white transition-colors font-medium"
              >
                {guide.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
