import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MapPin, Clock, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata = {
  title: "Visit Our Store in Bottle Gali | Premium Perfume Store Karachi",
  description:
    "Visit our physical shop in Bottle Gali, Saddar, Karachi. Test over 325 authentic perfume oils in person. Get directions, store hours, and contact details.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/store`,
  },
};

export default function StorePage() {
  const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "Our Store" }];

  return (
    <main className="bg-[var(--color-ivory)]">
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center text-white bg-[var(--color-charcoal)]">
        <Image
          src="/images/premium-perfumes.JPG" // Reusing image
          alt="Premium Perfume Store located in Bottle Gali, Saddar, Karachi"
          fill
          className="z-0 opacity-30 object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 p-6 max-w-4xl mx-auto">
          <p className="text-[var(--color-gold-light)] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Bottle Gali, Saddar
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 text-white">
            Visit Our Store
          </h1>
          <div className="luxury-divider !my-4" />
        </div>
      </section>

      <Breadcrumbs items={breadcrumbItems} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4">Experience the Scents in Person</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                Finding your signature scent is a deeply personal journey. While we try our best to describe notes online, nothing compares to experiencing the fragrance on your own skin. Visit our store in the historic Bottle Gali to test our entire collection of 325+ authentic perfume oils.
              </p>
            </div>

            <div className="bg-white p-8 border border-[var(--color-border)] shadow-sm">
              <h3 className="text-xl font-serif text-[var(--color-text)] mb-6 flex items-center gap-2">
                <MapPin className="text-[var(--color-gold)]" size={20} />
                Location
              </h3>
              <p className="text-[var(--color-text-secondary)] mb-6">
                <strong>Premium Perfume Store</strong><br />
                Shop No 12, Narain wal ji street,<br />
                Lawyers chamber, Bottle Gali, Seari Quarters,<br />
                Karachi, 74200, Pakistan
              </p>

              <div className="flex flex-col gap-3">
                <a href="https://www.google.com/maps/place/Premium+Perfume+Store/data=!4m2!3m1!1s0x0:0xe70cb253a90425cd?sa=X&ved=1t:2428&ictx=111" target="_blank" rel="noopener noreferrer" className="btn-luxury btn-luxury-outline w-full !justify-start">
                  <MapPin size={18} />
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-serif text-[var(--color-text)] mb-4 flex items-center gap-2">
                <Clock className="text-[var(--color-gold)]" size={20} />
                Opening Hours
              </h3>
              <ul className="space-y-2 text-[var(--color-text-secondary)] max-w-sm">
                <li className="flex justify-between border-b border-[var(--color-border)] pb-2">
                  <span>Monday - Thursday</span>
                  <span className="font-medium text-[var(--color-text)]">11:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-[var(--color-border)] pb-2 pt-2">
                  <span>Friday</span>
                  <span className="font-medium text-[var(--color-text)]">3:00 PM - 8:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-[var(--color-border)] pb-2 pt-2">
                  <span>Saturday</span>
                  <span className="font-medium text-[var(--color-text)]">11:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between pt-2 text-[var(--color-text-muted)]">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="h-full min-h-[400px] w-full bg-gray-200 relative border border-[var(--color-border)]">
            <iframe
              src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=24.8550421,67.0090323+(Premium%20Perfume%20Store)&t=&z=18&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Premium Perfume Store Location Map"
            ></iframe>
          </div>

        </div>
      </div>
    </main>
  );
}
