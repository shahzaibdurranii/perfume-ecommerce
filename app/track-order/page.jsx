import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import TrackOrderClient from "./TrackOrderClient";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import { trackOrderAction } from "@/app/actions/order.actions";
import { SITE_CONFIG } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Track Your Order | Live Shipment Status | Premium Perfume Store",
  description:
    "Track the live status of your perfume and attar order in Pakistan. Check packaging progress, courier dispatch details, and estimated delivery.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/track-order`,
  },
};

export default async function TrackOrderPage({ searchParams }) {
  const params = await searchParams;
  const orderNumber = params?.orderNumber || "";

  const [settings, initialOrderRes] = await Promise.all([
    getStoreSettingsAction(),
    orderNumber ? trackOrderAction(orderNumber) : Promise.resolve(null),
  ]);

  const initialOrder = initialOrderRes?.success ? initialOrderRes.order : null;

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Track Order" },
  ];

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Breadcrumbs items={breadcrumbs} />

        <Suspense fallback={<div className="p-12 text-center text-xs text-gray-500">Loading order tracker...</div>}>
          <TrackOrderClient initialOrder={initialOrder} settings={settings} />
        </Suspense>
      </div>
    </main>
  );
}
