import Link from "next/link";
import { generateFAQSchema } from "@/lib/seo";

export default function HomepageSEOContent() {
  const faqs = [
    {
      question: "Where to buy authentic perfumes in Karachi?",
      answer: "You can buy 100% authentic perfume oils and attar at Premium Perfume Store, located in Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi. We source directly from major fragrance houses and guarantee purity.",
    },
    {
      question: "What is the difference between attar and designer perfume oils?",
      answer: "Traditional attar is often distilled from natural botanical sources and has a heavy, oriental profile. Designer perfume oils are highly concentrated versions of modern fragrances, crafted by perfumers to smell exactly like expensive designer sprays (like Creed, Tom Ford, or Chanel) but with much greater longevity.",
    },
    {
      question: "Do perfume oils last longer in Pakistan's climate?",
      answer: "Yes. Pakistan's hot and humid climate causes alcohol-based sprays to evaporate very quickly. Perfume oils (attar) have no alcohol, meaning they bond with the skin and release fragrance slowly, often lasting 12-24 hours.",
    },
  ];

  const faqSchema = generateFAQSchema(faqs);

  return (
    <section className="bg-white border-t border-[var(--color-border)] py-16 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-6 text-center">
          The Premier Perfume Shop in Bottle Gali, Karachi
        </h2>
        <div className="luxury-divider" />
        
        <div className="prose prose-sm md:prose-base max-w-none text-[var(--color-text-secondary)] leading-relaxed space-y-6 text-center">
          <p>
            Welcome to <strong className="text-[var(--color-text)]">Premium Perfume Store</strong>, Karachi's most trusted destination for authentic fragrances. 
            Located in the historic <Link href="/store" className="text-[var(--color-gold)] hover:underline">Bottle Gali, Saddar</Link>, we have built a reputation for offering unparalleled quality and variety.
          </p>
          <p>
            Whether you are searching for a <Link href="/mens" className="text-[var(--color-gold)] hover:underline">long-lasting men's cologne</Link>, 
            an <Link href="/womens" className="text-[var(--color-gold)] hover:underline">elegant women's perfume</Link>, or a traditional oud attar, 
            our collection of over 325 concentrated fragrance oils has something for every palate. We cater to retail customers looking for a signature scent, 
            as well as <Link href="/wholesale-perfume-oils-karachi" className="text-[var(--color-gold)] hover:underline">wholesale clients</Link> looking to start their own perfume business.
          </p>
          <p>
            Visit our shop to test our collection in person, or browse our online catalog and order conveniently via WhatsApp. We offer fast, reliable Cash on Delivery (COD) services across Pakistan.
          </p>
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-serif font-light text-[var(--color-text)] mb-6 text-center">
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[var(--color-cream)] p-6 border border-[var(--color-border)] text-sm">
                <h4 className="font-medium text-[var(--color-text)] mb-2">{faq.question}</h4>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faq" className="text-sm text-[var(--color-gold)] hover:underline">
              Read all FAQs &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
