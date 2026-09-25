import { Droplets, Truck, ShieldCheck, Clock } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "100% Authentic Guaranteed",
      desc: "Every perfume oil and attar is direct from reputable global fragrance houses. Zero compromises on purity.",
    },
    {
      icon: Droplets,
      title: "High Longevity & Sillage",
      desc: "Concentrated alcohol-free formulations engineered to endure Pakistan's hot climate for 12 to 24+ hours.",
    },
    {
      icon: Truck,
      title: "Fast Nationwide Delivery",
      desc: "Express 24–48h dispatch in Karachi and 3–5 working days nationwide with Cash on Delivery (COD).",
    },
    {
      icon: Clock,
      title: "Personalized Scent Advice",
      desc: "Direct guidance via WhatsApp from our Bottle Gali fragrance specialists to match your signature profile.",
    },
  ];

  return (
    <section className="bg-[var(--color-cream-light)] py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-y border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 scroll-reveal">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-2.5 font-semibold">
            The Premium Standard
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            Why Discerning Fragrance Lovers Choose Us
          </h2>
          <div className="luxury-divider !my-4 !w-20 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 scroll-reveal-group">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white border border-[var(--color-border)] rounded-xs p-6 sm:p-7 text-center shadow-2xs hover:border-[var(--color-gold)] hover:shadow-md transition-all duration-300 flex flex-col items-center"
              >
                <div className="inline-flex items-center justify-center w-13 h-13 border border-[var(--color-gold)]/60 bg-[var(--color-ivory)] rounded-full mb-4.5 text-[var(--color-gold)]">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-serif text-base font-medium text-[var(--color-text)] mb-2 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-xs leading-relaxed font-light">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
