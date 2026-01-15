"use client"
import { Sparkles, Truck, ShieldCheck, Clock } from "lucide-react"

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-black" />,
      title: "Premium Quality",
      desc: "Crafted with high-end ingredients for a long-lasting impression.",
    },
    {
      icon: <Truck className="w-8 h-8 text-black" />,
      title: "Standard Shipping",
      desc: "We deliver to your doorstep with dependable shipping. Shipping charges apply.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-black" />,
      title: "100% Authentic",
      desc: "We guarantee original perfumes sourced directly from trusted brands.",
    },
    {
      icon: <Clock className="w-8 h-8 text-black" />,
      title: "Fast Delivery",
      desc: "Your orders are shipped quickly and securely within 2–3 business days.",
    },
  ]

  return (
    <section className="bg-white py-6 px-6 md:px-8 max-w-7xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl  font-serif font-light mb-10 tracking-wide">
        Why Choose Us
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex justify-center mb-4">{feature.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
