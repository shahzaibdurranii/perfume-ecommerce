import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/seo";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export const revalidate = 86400;

export const metadata = {
  title: "Delivery Information — Premium Perfume Store",
  description:
    "Fast and reliable nationwide delivery across Pakistan. Learn about our shipping times, costs, and advance payment process.",
  alternates: { canonical: `${SITE_CONFIG.domain}/delivery-information` },
};

export default async function DeliveryInformationPage() {
  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Delivery Information" },
  ];

  let settings = null;
  try {
    settings = await getStoreSettingsAction();
  } catch {}

  const whatsappNum = settings?.whatsappNumber || "923322510815";

  return (
    <main className="bg-[var(--color-ivory)]">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-serif font-light text-[var(--color-text)] mb-6">
            Delivery Information
          </h1>
          <div className="luxury-divider" />
        </div>

        <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-8">
          
          <div className="bg-white p-8 border border-[var(--color-border)] shadow-sm mb-10">
            <h2 className="text-2xl font-serif font-light text-[var(--color-text)] mb-4 mt-0">Nationwide Delivery</h2>
            <p>
              Premium Perfume Store delivers to all major cities and towns across Pakistan via trusted courier partners (such as TCS, Leopard, and Trax).
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Karachi:</strong> 1-2 business days.</li>
              <li><strong>Major Cities (Lahore, Islamabad, Rawalpindi, etc.):</strong> 2-4 business days.</li>
              <li><strong>Remote Areas:</strong> 4-6 business days.</li>
            </ul>
          </div>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Shipping &amp; Delivery Charges</h2>
          <p>
            Because we supply both individual bottles and bulk wholesale quantities (ranging from small tola vials up to 10+ KG carboys of perfume oils), delivery charges are calculated at actual courier rates based on the <strong>total parcel weight</strong> and your <strong>destination city</strong>.
          </p>
          <p className="mt-3">
            Once you submit your order request, our team will calculate the exact courier fee and confirm the complete payable total with you directly via WhatsApp prior to dispatch.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Payment Methods</h2>
          <p>
            We accept direct bank transfers as advance payment. After we confirm product availability with you, please transfer the full order amount and share your payment receipt on WhatsApp. We confirm advance payment before dispatching your order.
          </p>

          <h2 className="text-2xl font-serif font-light text-[var(--color-text)] !mt-10">Order Tracking</h2>
          <p>
            Once your order is confirmed and dispatched from our shop in Bottle Gali, we will provide you with a tracking number so you can monitor your delivery online directly on our <Link href="/track-order" className="text-[var(--color-gold)] hover:underline">Track Order</Link> page.
          </p>

          <div className="bg-[var(--color-cream)] p-8 mt-12 border border-[var(--color-border)] text-center">
            <h3 className="text-xl font-serif text-[var(--color-text)] mb-4">Have Questions About Delivery?</h3>
            <p className="mb-6">
              Our team is ready to assist you. Contact us directly for any specific delivery requests.
            </p>
            <a href={`https://wa.me/${whatsappNum}`} target="_blank" rel="noopener noreferrer" className="btn-luxury btn-luxury-dark">
              Message us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
