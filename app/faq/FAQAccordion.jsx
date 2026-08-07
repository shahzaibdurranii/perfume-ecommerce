"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-[var(--color-border)] bg-white overflow-hidden">
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex justify-between items-center p-5 text-left hover:bg-[var(--color-cream)] transition-colors"
            aria-expanded={openIndex === index}
          >
            <span className="font-medium text-[var(--color-text)] pr-4">
              {faq.question}
            </span>
            {openIndex === index ? (
              <ChevronUp className="h-5 w-5 text-[var(--color-gold)] shrink-0" />
            ) : (
              <ChevronDown className="h-5 w-5 text-[var(--color-text-muted)] shrink-0" />
            )}
          </button>
          
          <div 
            className={`transition-all duration-300 ease-in-out ${
              openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            } overflow-hidden`}
          >
            <div className="p-5 pt-0 text-[var(--color-text-secondary)] leading-relaxed border-t border-[var(--color-border-light)] mt-2">
              <p className="pt-3">{faq.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
