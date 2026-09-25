import Image from "next/image";
import { Star, Quote } from "lucide-react";

export default function DynamicTestimonials({ testimonials = [] }) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto bg-white/40 my-8 rounded-xs border border-[var(--color-border)]">
      <div className="text-center mb-12 scroll-reveal">
        <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-2 font-medium">
          Voices of Distinction
        </p>
        <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
          Customer Testimonials
        </h2>
        <div className="luxury-divider" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-reveal-group">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="p-6 bg-white border border-[var(--color-border)] shadow-xs rounded-xs flex flex-col justify-between hover:border-[var(--color-gold)] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1 text-[var(--color-gold)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < t.rating
                          ? "fill-[var(--color-gold)] text-[var(--color-gold)]"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <Quote size={20} className="text-gray-300" />
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] italic leading-relaxed mb-6">
                &ldquo;{t.content}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
              {t.image ? (
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[var(--color-gold)] shrink-0">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-[var(--color-charcoal)] text-[var(--color-gold)] flex items-center justify-center font-serif text-sm font-semibold shrink-0">
                  {t.name.charAt(0)}
                </div>
              )}
              <div>
                <h4 className="text-sm font-medium text-[var(--color-text)]">
                  {t.name}
                </h4>
                {(t.designation || t.company) && (
                  <p className="text-xs text-[var(--color-text-secondary)]">
                    {[t.designation, t.company].filter(Boolean).join(", ")}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
