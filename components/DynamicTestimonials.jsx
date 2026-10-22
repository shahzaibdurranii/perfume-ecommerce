import Image from "next/image";
import { Star, Quote } from "lucide-react";

export default function DynamicTestimonials({
  testimonials = [],
  showHeader = true,
  bare = false,
}) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      className={
        bare
          ? "max-w-7xl mx-auto"
          : "py-6 sm:py-14 px-4 sm:px-6 max-w-7xl mx-auto my-3 sm:my-8 rounded-lg border border-gray-150 bg-gray-50/50"
      }
    >
      {showHeader && (
        <div className="text-center mb-5 sm:mb-8">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a] block">
            Voices of Distinction
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-1">
            Customer Testimonials
          </h2>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="p-6 bg-white border border-gray-150 shadow-2xs rounded-lg flex flex-col justify-between hover:shadow-md transition-all duration-300"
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
