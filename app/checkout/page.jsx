import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CheckoutForm from "./CheckoutForm";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import { SITE_CONFIG } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Secure Checkout — Cash on Delivery & Bank Transfer | Premium Perfume Store",
  description:
    "Complete your fragrance order with Cash on Delivery or Bank Transfer. Fast, nationwide delivery across Pakistan from Bottle Gali, Saddar, Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/checkout`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CheckoutPage() {
  const settings = await getStoreSettingsAction();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Shopping Cart", href: "/cart" },
    { name: "Checkout" },
  ];

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <Breadcrumbs items={breadcrumbs} />

        <div className="border-b border-[var(--color-border)] pb-4">
          <h1 className="text-3xl font-serif font-light text-[var(--color-text)]">
            Checkout &amp; Shipping
          </h1>
          <p className="text-xs uppercase tracking-widest text-[var(--color-gold)] font-medium mt-1">
            Complete Your Purchase
          </p>
        </div>

        <Suspense fallback={<div className="p-12 text-center text-xs text-gray-400">Loading checkout...</div>}>
          <CheckoutForm settings={settings} />
        </Suspense>
      </div>
    </main>
  );
}