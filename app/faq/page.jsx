import Breadcrumbs from "@/components/Breadcrumbs";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SITE_CONFIG, generateFAQSchema } from "@/lib/seo";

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
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export default async function FAQPage() {
  const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "FAQ" }];

  let settings = null;
  try {
    settings = await getStoreSettingsAction();
  } catch {}

  const whatsappNum = settings?.whatsappNumber || "923322510815";

  const faqs = [
    {
      question: "Are your perfumes original and authentic?",
      answer:
        "Our oils are genuine products from the listed suppliers. Items marked TYPE or linked to a designer fragrance are impression or inspired-by oils, not original designer bottles. We explain the product source and let Karachi customers test fragrances in store.",
    },
    {
      question:
        "What is the difference between your perfume oil and an alcohol spray?",
      answer:
        "Perfume oils and attar are oil-based fragrance products, while Eau de Parfum and Eau de Toilette are alcohol-based sprays. Oils can feel richer and may last longer for some people, but longevity depends on skin, weather, application and the specific product.",
    },
    {
      question: "How do I pay for an order?",
      answer:
        "We first confirm product availability with you on WhatsApp. You then pay the full amount in advance by direct bank transfer and share your receipt so we can confirm and dispatch your order.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Standard delivery takes 1-2 business days within Karachi and 2-4 business days for other major cities across Pakistan.",
    },
    {
      question: "Can I test the fragrances before buying?",
      answer:
        "Yes! If you are in Karachi, we highly encourage you to visit our physical store in Bottle Gali, Saddar to test our entire collection in person.",
    },
    {
      question: "Do your perfume oils stain clothes?",
      answer:
        "Because our oils are highly concentrated, applying them directly to light-colored fabrics may leave a temporary mark. We recommend applying the oil to your pulse points (skin) or rubbing a small amount on your palms before lightly brushing your clothes.",
    },
    {
      question: "Do you offer wholesale pricing?",
      answer:
        "Yes, we are a major wholesaler in Pakistan. Contact us via WhatsApp for bulk pricing, minimum order quantities, and catalog details.",
    },
    {
      question: "What is your refund and exchange policy?",
      answer:
        "We offer a 7-day exchange window for unused, unopened bottles and vials in original packaging. We also provide a 100% free replacement guarantee if any bottle arrives damaged or leaking in courier transit. Visit our Refund & Exchange Policy page for complete terms or message us on WhatsApp.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateFAQSchema(faqs)),
        }}
      />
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
              Still have questions? We&apos;re here to help.
            </p>
            <a
              href={`https://wa.me/${whatsappNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-gold)] hover:underline font-medium"
            >
              Message us on WhatsApp &rarr;
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
