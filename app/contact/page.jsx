import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MapPin, Phone, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { SITE_CONFIG } from "@/lib/seo";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact Us | Premium Perfume Store Karachi",
  description:
    "Get in touch with Premium Perfume Store via WhatsApp or visit our shop in Bottle Gali, Saddar, Karachi. We're here to help you find your signature scent.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact`,
  },
};

export default async function ContactPage() {
  const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "Contact Us" }];

  let settings = null;
  try {
    settings = await getStoreSettingsAction();
  } catch {}

  const address = settings?.address || "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi, 74200, Pakistan";
  const whatsappNum = settings?.whatsappNumber || "923322510815";
  const contactPhone = settings?.contactPhone || "+92 332 2510815";
  const email = settings?.email || "info@premiumperfumestore.com";
  const storeName = settings?.storeName || "Premium Perfume Store";

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <p className="text-[var(--color-gold)] text-xs tracking-[0.25em] uppercase mb-4 font-medium">
            Get in Touch
          </p>
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
            Contact Us
          </h1>
          <div className="luxury-divider" />
          <p className="text-[var(--color-text-secondary)] mt-4 max-w-2xl mx-auto">
            Whether you have a question about a fragrance, need wholesale
            pricing, or want to track an order, we're here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          <div className="space-y-8">
            <h2 className="text-2xl font-serif font-light text-[var(--color-text)] border-b border-[var(--color-border)] pb-4">
              Contact Information
            </h2>

            <div className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <MapPin
                  className="h-6 w-6 text-[var(--color-gold)]"
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-[var(--color-text)] mb-1">
                  Visit Our Store
                </h3>
                <p className="text-[var(--color-text-secondary)] whitespace-pre-line leading-relaxed">
                  {address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <WhatsAppIcon
                  className="h-6 w-6 text-[var(--color-whatsapp)]"
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-[var(--color-text)] mb-1">
                  WhatsApp (Fastest Response)
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-2">
                  For orders, recommendations, and wholesale inquiries.
                </p>
                <a
                  href={`https://wa.me/${whatsappNum}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-gold)] hover:underline font-medium"
                >
                  +{whatsappNum}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <Phone
                  className="h-6 w-6 text-[var(--color-gold)]"
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-[var(--color-text)] mb-1">
                  Call Us
                </h3>
                <a
                  href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors"
                >
                  {contactPhone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 flex-shrink-0">
                <Mail
                  className="h-6 w-6 text-[var(--color-gold)]"
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-[var(--color-text)] mb-1">
                  Email
                </h3>
                <a
                  href={`mailto:${email}`}
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-gold)] transition-colors"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 border border-[var(--color-border)] shadow-sm">
            <h2 className="text-2xl font-serif font-light text-[var(--color-text)] border-b border-[var(--color-border)] pb-4 mb-8">
              Store Hours
            </h2>
            <ul className="space-y-4 text-[var(--color-text-secondary)]">
              <li className="flex justify-between items-center gap-4">
                <span>Timing</span>
                <span className="font-medium text-[var(--color-text)]">
                  9:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
            <div className="mt-8 pt-8 border-t border-[var(--color-border)]">
              <p className="text-sm text-[var(--color-text-muted)] mb-4">
                Note: WhatsApp support is available 7 days a week.
              </p>
              <a
                href={`https://wa.me/${whatsappNum}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white hover:!bg-green-700 hover:!border-green-700"
              >
                <WhatsAppIcon size={18} />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
