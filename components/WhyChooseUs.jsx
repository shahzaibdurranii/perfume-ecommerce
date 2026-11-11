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
      desc: "Express 24–48h dispatch in Karachi and 3–5 working days nationwide after advance payment confirmation.",
    },
    {
      icon: Clock,
      title: "Personalized Scent Advice",
      desc: "Direct guidance via WhatsApp from our Bottle Gali fragrance specialists to match your signature profile.",
    },
  ];

  return (
    <section className="bg-gray-50/60 py-8 sm:py-14 px-4 sm:px-6 lg:px-8 border-y border-gray-150">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6 sm:mb-10">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a] block">
            The Premium Standard
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-1">
            Why Customers Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-150 rounded-lg p-6 text-center shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col items-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-50 text-[#1f3c2a] rounded-full mb-3.5">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-normal">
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
