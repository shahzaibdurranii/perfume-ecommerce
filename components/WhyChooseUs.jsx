import { Sparkles, Truck, ShieldCheck, Clock } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: "100% Authentic",
      desc: "Every fragrance sourced directly from trusted manufacturers. We guarantee genuine products.",
    },
    {
      icon: Sparkles,
      title: "Premium Quality",
      desc: "Crafted with the finest ingredients for rich, long-lasting impressions.",
    },
    {
      icon: Truck,
      title: "Nationwide Delivery",
      desc: "Fast, reliable shipping across Pakistan. 2–3 days in Karachi, 3–5 days nationwide.",
    },
    {
      icon: Clock,
      title: "Expert Guidance",
      desc: "Our team helps you discover your signature scent with personalized recommendations.",
    },
  ];

  return (
    <section className="bg-[var(--color-cream)] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-3 font-medium">
            Our Promise
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            Why Choose Us
          </h2>
          <div className="luxury-divider" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="luxury-card rounded-none p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 border border-[var(--color-gold)] rounded-full mb-5">
                  <Icon className="w-6 h-6 text-[var(--color-gold)]" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-[var(--color-text)] mb-2 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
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
