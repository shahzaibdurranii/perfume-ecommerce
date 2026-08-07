import Breadcrumbs from "@/components/Breadcrumbs";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Frequently Asked Questions | Premium Perfume Store",
  description:
    "Find answers to common questions about our perfume oils, shipping, authenticity, and more. Premium Perfume Store Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/faq`,
  },
};

// We will use a Client Component internally for the accordion functionality,
// but the main page remains a Server Component for SEO.
import FAQAccordion from "./FAQAccordion";

export default function FAQPage() {
  const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "FAQ" }];

  const faqs = [
    {
      question: "Are your perfumes original and authentic?",
      answer: "Yes. We source our perfume oils directly from world-renowned fragrance manufacturers. They are 100% authentic, pure, and undiluted. We guarantee their quality.",
    },
    {
      question: "What is the difference between your perfume oil and an alcohol spray?",
      answer: "Designer sprays (Eau de Parfum / Eau de Toilette) contain 80-90% alcohol, which causes the scent to evaporate quickly, especially in hot climates. Our products are pure perfume oils (attar) with zero alcohol. They bond with your skin and last significantly longer (12-24 hours).",
    },
    {
      question: "Do you offer Cash on Delivery (COD)?",
      answer: "Yes, we offer Cash on Delivery across Pakistan. You can place your order via WhatsApp and pay when the courier delivers the package to your doorstep.",
    },
    {
      question: "How long does delivery take?",
      answer: "Standard delivery takes 1-2 business days within Karachi and 2-4 business days for other major cities across Pakistan.",
    },
    {
      question: "Can I test the fragrances before buying?",
      answer: "Yes! If you are in Karachi, we highly encourage you to visit our physical store in Bottle Gali, Saddar to test our entire collection in person.",
    },
    {
      question: "Do your perfume oils stain clothes?",
      answer: "Because our oils are highly concentrated, applying them directly to light-colored fabrics may leave a temporary mark. We recommend applying the oil to your pulse points (skin) or rubbing a small amount on your palms before lightly brushing your clothes.",
    },
    {
      question: "Do you offer wholesale pricing?",
      answer: "Yes, we are a major wholesaler in Pakistan. Contact us via WhatsApp for bulk pricing, minimum order quantities, and catalog details.",
    },
  ];

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
            Support
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
            Frequently Asked Questions
          </h1>
          <div className="luxury-divider" />
        </div>

        <FAQAccordion faqs={faqs} />
        
        <div className="mt-16 text-center pt-8 border-t border-[var(--color-border)]">
          <p className="text-[var(--color-text-secondary)] mb-4">
            Still have questions? We're here to help.
          </p>
          <a href="https://wa.me/923322510815" target="_blank" rel="noopener noreferrer" className="text-[var(--color-gold)] hover:underline font-medium">
            Message us on WhatsApp &rarr;
          </a>
        </div>
      </div>
    </main>
  );
}
