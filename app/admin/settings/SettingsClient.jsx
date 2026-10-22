"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, Truck, Save, Loader2, Check, Megaphone, RotateCcw, FileText, ExternalLink, Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { updateStoreSettingsAction, testFormspreeConnectionAction } from "@/app/actions/settings.actions";

const STANDARD_REFUND_POLICY_TEMPLATE = `At Premium Perfume Store, Karachi, we take pride in delivering 100% authentic, luxury French & Arabian perfume oils, pure attars, and premium bottles. Every product is individually inspected and safely packed in protective bubble wrap before courier dispatch.

### 7-Day Exchange Window
We offer a 7-day exchange window from the date your package is marked delivered by the courier service.
• Fragrance bottles, attar vials, caps, and boxes must be completely unused, unswatched, and in their original packaging with factory seals intact.
• To initiate an exchange, provide your Order Number or receipt to our WhatsApp support team.

### Transit Damage & Leakage Guarantee (100% Free Replacement)
Glass flacons and pure fragrance oils are delicate. If your parcel arrives damaged or leaking:
1. Take a quick photo or video while unboxing your package.
2. Contact our WhatsApp support at +92 332 2510815 within 24 hours of delivery.
3. We will immediately dispatch a complimentary replacement bottle at zero extra courier charge, or issue an immediate refund if the item is out of stock.

### Non-Returnable Items (Hygiene & Fragrance Preservation)
Due to strict hygiene, cosmetic purity, and the nature of concentrated perfumery:
• Sprayed, opened, or sampled perfume bottles cannot be returned once the seal is broken or liquid has been dispensed.
• Custom-decanted attar blends or bespoke gift sets are final sale unless damaged during courier transit.

### In-Store Returns & Exchanges (Bottle Gali, Saddar)
Local Karachi customers are warmly invited to visit our physical flagship store for instant in-person inspection and exchange:
• Address: Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi 74200.
• Open Monday to Saturday: 11:00 AM – 9:30 PM.

### Refund Methods & Processing Speed
Approved refunds are processed within 2 to 3 business days via:
• Direct Bank Transfer (Meezan Bank, HBL, Bank Alfalah, etc.)
• JazzCash or Easypaisa mobile wallets.

Need assistance or have a question about your order? Chat with our team directly on WhatsApp (+92 332 2510815).`;

export default function SettingsClient({ initialSettings }) {
  const router = useRouter();
  const [storeName, setStoreName] = useState(initialSettings?.storeName || "");
  const [contactPhone, setContactPhone] = useState(initialSettings?.contactPhone || "");
  const [whatsappNumber, setWhatsappNumber] = useState(initialSettings?.whatsappNumber || "");
  const [email, setEmail] = useState(initialSettings?.email || "");
  const [address, setAddress] = useState(initialSettings?.address || "");
  const [deliveryFee, setDeliveryFee] = useState(initialSettings?.deliveryFee || 250);
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState(
    initialSettings?.freeDeliveryThreshold || 5000
  );

  // Top Announcement Bar Settings
  const [announcementEnabled, setAnnouncementEnabled] = useState(
    initialSettings?.announcementEnabled ?? true
  );
  const [announcementText, setAnnouncementText] = useState(
    initialSettings?.announcementText || ""
  );
  const [announcementLink, setAnnouncementLink] = useState(
    initialSettings?.announcementLink || ""
  );
  const [announcementLinkText, setAnnouncementLinkText] = useState(
    initialSettings?.announcementLinkText || ""
  );

  // Bank details for manual advance transfer
  const [bankName, setBankName] = useState(initialSettings?.bankName || "");
  const [accountTitle, setAccountTitle] = useState(initialSettings?.accountTitle || "");
  const [accountNumber, setAccountNumber] = useState(initialSettings?.accountNumber || "");
  const [iban, setIban] = useState(initialSettings?.iban || "");
  const [bankInstructions, setBankInstructions] = useState(
    initialSettings?.bankInstructions || ""
  );
  const [paymentWhatsappNumber, setPaymentWhatsappNumber] = useState(
    initialSettings?.paymentWhatsappNumber || ""
  );

  // Dynamic Refund & Exchange Policy
  const [refundPolicy, setRefundPolicy] = useState(
    initialSettings?.refundPolicy || ""
  );

  // Email Notifications (Formspree Integration)
  const [orderEmailNotificationEnabled, setOrderEmailNotificationEnabled] = useState(
    initialSettings?.orderEmailNotificationEnabled ?? true
  );
  const [formspreeEndpoint, setFormspreeEndpoint] = useState(
    initialSettings?.formspreeEndpoint || ""
  );
  const [orderNotificationEmail, setOrderNotificationEmail] = useState(
    initialSettings?.orderNotificationEmail || initialSettings?.email || "info@premiumperfumestore.com"
  );
  const [testingFormspree, setTestingFormspree] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleTestFormspree() {
    setTestingFormspree(true);
    setTestResult(null);

    try {
      const res = await testFormspreeConnectionAction({
        endpoint: formspreeEndpoint,
        recipientEmail: orderNotificationEmail,
      });

      setTestResult(res);
    } catch (err) {
      setTestResult({ success: false, error: err.message || "Failed to send test email." });
    } finally {
      setTestingFormspree(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMsg("");

    try {
      const res = await updateStoreSettingsAction({
        storeName,
        contactPhone,
        whatsappNumber,
        email,
        address,
        deliveryFee: Number(deliveryFee),
        freeDeliveryThreshold: Number(freeDeliveryThreshold),
        bankName,
        accountTitle,
        accountNumber,
        iban,
        bankInstructions,
        paymentWhatsappNumber,
        announcementEnabled,
        announcementText,
        announcementLink,
        announcementLinkText,
        refundPolicy,
        orderEmailNotificationEnabled,
        formspreeEndpoint,
        orderNotificationEmail,
      });

      if (res.success) {
        setMsg("Store settings updated successfully!");
        router.refresh();
      } else {
        setMsg("Failed to update settings.");
      }
    } catch {
      setMsg("An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl mx-auto pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-gray-900">
            Store &amp; Payment Settings
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Configure promotional announcement banner, contact info, delivery charges, WhatsApp phone, and bank transfer credentials.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs shadow-xs disabled:opacity-50 cursor-pointer"
        >
          {saving ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Save size={14} />
          )}
          <span>Save All Settings</span>
        </button>
      </div>

      {msg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xs flex items-center gap-2">
          <Check size={15} />
          <span>{msg}</span>
        </div>
      )}

      {/* SECTION 0: PROMOTIONAL TOP BANNER */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Megaphone className="w-5 h-5 text-[var(--color-gold)]" />
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Top Announcement &amp; Promotion Banner
              </h2>
              <p className="text-xs text-gray-500">
                Display an attention-grabbing luxury banner above the website navigation bar.
              </p>
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <span className="text-xs font-medium text-gray-600">
              {announcementEnabled ? "Banner Active" : "Banner Disabled"}
            </span>
            <input
              type="checkbox"
              checked={announcementEnabled}
              onChange={(e) => setAnnouncementEnabled(e.target.checked)}
              className="w-4 h-4 accent-[var(--color-gold)] rounded cursor-pointer"
            />
          </label>
        </div>

        {/* Live Preview */}
        <div className="bg-[#141414] text-white p-3 rounded-xs border border-amber-900/30">
          <div className="text-[10px] uppercase tracking-widest text-[var(--color-gold)] font-mono mb-1">
            Live Banner Preview
          </div>
          {announcementEnabled ? (
            <div className="flex items-center justify-center gap-2 text-xs text-center flex-wrap py-1 text-gray-200 font-light">
              <span>{announcementText || "Complimentary Express Delivery Across Pakistan on Orders Over PKR 5,000"}</span>
              {announcementLink && (
                <span className="text-[var(--color-gold)] font-semibold uppercase text-[10px] tracking-wider underline">
                  {announcementLinkText || "Shop Now"} &rarr;
                </span>
              )}
            </div>
          ) : (
            <div className="text-xs text-gray-400 italic py-1 text-center">
              Banner is currently disabled. Customers will not see a top bar.
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Banner Promotional Text
            </label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              placeholder="e.g. Complimentary Express Delivery Across Pakistan on Orders Over PKR 5,000 | Order Direct via WhatsApp"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Action / CTA Link (Optional)
            </label>
            <input
              type="text"
              value={announcementLink}
              onChange={(e) => setAnnouncementLink(e.target.value)}
              placeholder="e.g. /products or /store or /brand/roja-parfums"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Action Link Text (Optional)
            </label>
            <input
              type="text"
              value={announcementLinkText}
              onChange={(e) => setAnnouncementLinkText(e.target.value)}
              placeholder="e.g. Shop Now, Explore, Claim Offer"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* SECTION 1: WHATSAPP & CONTACT */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
          <WhatsAppIcon className="w-5 h-5 text-[var(--color-whatsapp)]" />
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Store Contact &amp; WhatsApp Integration
            </h2>
            <p className="text-xs text-gray-500">
              The WhatsApp number used across the navbar, floating chat, and order receipt verification.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Store WhatsApp Number (digits only with country code) *
            </label>
            <input
              type="text"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="923322510815"
              className="w-full px-3 py-2 border border-gray-300 text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">
              Format: 923XXXXXXXXX (no + or spaces)
            </span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Public Display Phone *
            </label>
            <input
              type="text"
              required
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+92 332 2510815"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Store Name
            </label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Support Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Physical Store Address
            </label>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: BANK TRANSFER DETAILS */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
          <Building2 className="w-5 h-5 text-[var(--color-gold)]" />
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Bank Transfer / Manual Payment Details
            </h2>
            <p className="text-xs text-gray-500">
              Shown to customers at checkout when selecting &quot;Bank Transfer / Advance Payment&quot;.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Bank Name
            </label>
            <input
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="e.g. Meezan Bank, Bank Alfalah, HBL"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Account Title
            </label>
            <input
              type="text"
              value={accountTitle}
              onChange={(e) => setAccountTitle(e.target.value)}
              placeholder="e.g. Premium Perfume Store"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Account Number
            </label>
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="e.g. 01020304050607"
              className="w-full px-3 py-2 border border-gray-300 text-xs font-mono focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              IBAN
            </label>
            <input
              type="text"
              value={iban}
              onChange={(e) => setIban(e.target.value)}
              placeholder="PK00MEZN0000000102030405"
              className="w-full px-3 py-2 border border-gray-300 text-xs font-mono focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Payment Instructions
            </label>
            <textarea
              rows={2}
              value={bankInstructions}
              onChange={(e) => setBankInstructions(e.target.value)}
              placeholder="Instructions displayed to customer regarding transferring and sharing screenshot..."
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 pt-2 border-t border-gray-100">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              WhatsApp Number for Payment Screenshot / Proof
            </label>
            <input
              type="text"
              value={paymentWhatsappNumber}
              onChange={(e) => setPaymentWhatsappNumber(e.target.value)}
              placeholder="e.g. 923322510815 (Leave blank to use main store WhatsApp)"
              className="w-full px-3 py-2 border border-gray-300 text-xs font-mono focus:border-[var(--color-gold)] focus:outline-none"
            />
            <p className="text-[11px] text-gray-500 mt-1">
              Customers selecting Bank Transfer will see this WhatsApp number with a direct &quot;Send Screenshot on WhatsApp&quot; button at checkout. If left blank, it automatically defaults to your main store WhatsApp number ({whatsappNumber || "923322510815"}).
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: SHIPPING & DELIVERY */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
          <Truck className="w-5 h-5 text-blue-600" />
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Shipping &amp; Delivery Charges
            </h2>
            <p className="text-xs text-gray-500">
              Standard flat courier rate and threshold for free nationwide delivery.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Standard Delivery Fee (PKR)
            </label>
            <input
              type="number"
              value={deliveryFee}
              onChange={(e) => setDeliveryFee(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs font-semibold focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Free Delivery Threshold (PKR)
            </label>
            <input
              type="number"
              value={freeDeliveryThreshold}
              onChange={(e) => setFreeDeliveryThreshold(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs font-semibold focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">
              Orders equal to or above this amount receive free shipping.
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 4: REFUND & EXCHANGE POLICY */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <RotateCcw className="w-5 h-5 text-amber-600" />
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Refund &amp; Exchange Policy
              </h2>
              <p className="text-xs text-gray-500">
                Manage your store&apos;s customer return window, courier transit damage protection, and exchange rules.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                if (
                  !refundPolicy ||
                  window.confirm(
                    "Overwrite current policy with the standard luxury fragrance template?"
                  )
                ) {
                  setRefundPolicy(STANDARD_REFUND_POLICY_TEMPLATE);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-medium rounded-xs transition-colors cursor-pointer"
            >
              <FileText size={13} className="text-amber-700" />
              <span>Load Standard Luxury Template</span>
            </button>

            {refundPolicy && (
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Clear custom policy? The website will revert to the default luxury policy."
                    )
                  ) {
                    setRefundPolicy("");
                  }
                }}
                className="px-2.5 py-1.5 text-xs text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}

            <a
              href="/refund-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--color-gold)] hover:underline font-medium"
            >
              <span>View Live Page</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-medium text-gray-700">
              Policy Content (Markdown &amp; Headings Supported)
            </label>
            <span className="text-[11px] text-gray-400 font-mono">
              {refundPolicy ? `${refundPolicy.length} characters` : "Using Default System Policy"}
            </span>
          </div>

          <textarea
            rows={14}
            value={refundPolicy}
            onChange={(e) => setRefundPolicy(e.target.value)}
            placeholder={`Leave blank to use the built-in luxury policy, or click "Load Standard Luxury Template" above to customize...`}
            className="w-full px-3.5 py-3 border border-gray-300 text-xs font-mono leading-relaxed focus:border-[var(--color-gold)] focus:outline-none rounded-xs"
          />

          <p className="text-[11px] text-gray-500 mt-1.5">
            Tip: You can use <code className="bg-gray-100 px-1 py-0.5 rounded text-[10px]">### Heading</code> for section titles, bullet points with <code className="bg-gray-100 px-1 py-0.5 rounded text-[10px]">•</code> or <code className="bg-gray-100 px-1 py-0.5 rounded text-[10px]">-</code>, and bold with <code className="bg-gray-100 px-1 py-0.5 rounded text-[10px]">**text**</code>. Changes go live immediately on save.
          </p>
        </div>

        {/* Live Admin Preview */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <FileText size={13} className="text-gray-500" />
              Storefront Preview
            </span>
            <span className="text-[10px] text-gray-400">
              {refundPolicy ? "Custom Admin Content" : "Default Built-in Policy"}
            </span>
          </div>

          <div className="bg-white p-4 border border-gray-200 text-xs text-gray-700 space-y-3 max-h-64 overflow-y-auto leading-relaxed">
            {(refundPolicy || STANDARD_REFUND_POLICY_TEMPLATE)
              .split("\n\n")
              .map((block, idx) => {
                const trimmed = block.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith("### ")) {
                  return (
                    <h4
                      key={idx}
                      className="font-serif font-semibold text-sm text-gray-900 pt-2 border-b border-gray-100 pb-1"
                    >
                      {trimmed.replace("### ", "")}
                    </h4>
                  );
                }

                if (trimmed.includes("\n•") || trimmed.includes("\n-") || trimmed.startsWith("•") || trimmed.startsWith("-")) {
                  const lines = trimmed.split("\n");
                  return (
                    <ul key={idx} className="list-disc pl-5 space-y-1 text-gray-600">
                      {lines.map((line, lIdx) => {
                        const cleanLine = line.replace(/^[•\-\*]\s*/, "").trim();
                        return cleanLine ? <li key={lIdx}>{cleanLine}</li> : null;
                      })}
                    </ul>
                  );
                }

                if (trimmed.match(/^[0-9]+\.\s/m)) {
                  const lines = trimmed.split("\n");
                  return (
                    <ol key={idx} className="list-decimal pl-5 space-y-1 text-gray-600">
                      {lines.map((line, lIdx) => {
                        const cleanLine = line.replace(/^[0-9]+\.\s*/, "").trim();
                        return cleanLine ? <li key={lIdx}>{cleanLine}</li> : null;
                      })}
                    </ol>
                  );
                }

                return (
                  <p key={idx} className="text-gray-600">
                    {trimmed}
                  </p>
                );
              })}
          </div>
        </div>
      </div>

      {/* SECTION 5: ORDER EMAIL NOTIFICATIONS (FORMSPREE INTEGRATION) */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Mail className="w-5 h-5 text-emerald-600" />
            <div>
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                Order Email Alerts (Formspree Integration)
              </h2>
              <p className="text-xs text-gray-500">
                Receive instant email alerts with order details and customer payment screenshots whenever an order is placed.
              </p>
            </div>
          </div>

          <a
            href="https://formspree.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium rounded-xs transition-colors"
          >
            <span>Open Formspree.io</span>
            <ExternalLink size={12} />
          </a>
        </div>

        <div className="space-y-4">
          {/* Notification Toggle */}
          <label className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-xs cursor-pointer">
            <input
              type="checkbox"
              checked={orderEmailNotificationEnabled}
              onChange={(e) => setOrderEmailNotificationEnabled(e.target.checked)}
              className="w-4 h-4 text-[#1f3c2a] rounded-xs"
            />
            <div className="space-y-0.5">
              <span className="text-xs font-semibold text-gray-900 block">
                Enable Instant Email Alerts for New Orders
              </span>
              <span className="text-[11px] text-gray-500 block">
                When enabled, Formspree will forward each new order with full line items, delivery address, and payment screenshot.
              </span>
            </div>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Formspree Form ID or Endpoint URL *
              </label>
              <input
                type="text"
                value={formspreeEndpoint}
                onChange={(e) => setFormspreeEndpoint(e.target.value)}
                placeholder="e.g. xpzgvnyq or https://formspree.io/f/xpzgvnyq"
                className="w-full px-3 py-2 border border-gray-300 text-xs font-mono focus:outline-none focus:border-[#1f3c2a]"
              />
              <span className="text-[11px] text-gray-400 block mt-1">
                Paste your Formspree Form ID (e.g. <code>xpzgvnyq</code>) or full form URL.
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Admin Notification Email (Recipient)
              </label>
              <input
                type="email"
                value={orderNotificationEmail}
                onChange={(e) => setOrderNotificationEmail(e.target.value)}
                placeholder="e.g. orders@premiumperfumestore.com"
                className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none focus:border-[#1f3c2a]"
              />
              <span className="text-[11px] text-gray-400 block mt-1">
                The email address configured in Formspree to receive order alerts.
              </span>
            </div>
          </div>

          {/* Test Formspree Button & Status */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50/80 p-3.5 rounded-xs border border-gray-200">
            <div className="text-xs text-gray-600">
              <span className="font-semibold block text-gray-800 mb-0.5">Test Formspree Endpoint</span>
              <span>Send a sample test notification to verify that Formspree reaches your inbox.</span>
            </div>

            <button
              type="button"
              onClick={handleTestFormspree}
              disabled={testingFormspree || !formspreeEndpoint.trim()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#1f3c2a] hover:bg-[#162c1f] text-white text-xs font-semibold rounded-xs shadow-xs transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              {testingFormspree ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Sending Test...</span>
                </>
              ) : (
                <>
                  <Send size={13} />
                  <span>Send Test Alert</span>
                </>
              )}
            </button>
          </div>

          {/* Test Result Feedback Badge */}
          {testResult && (
            <div
              className={`p-3 rounded-xs border text-xs flex items-start gap-2.5 ${
                testResult.success
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              {testResult.success ? (
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-semibold block">
                  {testResult.success ? "Formspree Connection Verified!" : "Formspree Connection Error"}
                </span>
                <span className="text-[11px] block mt-0.5">
                  {testResult.message || testResult.error}
                </span>
              </div>
            </div>
          )}

          {/* Quick Setup Instructions */}
          <div className="p-3 bg-emerald-50/60 border border-emerald-200/70 rounded-xs text-xs space-y-1.5 text-emerald-950">
            <span className="font-semibold uppercase tracking-wider text-[10px] text-emerald-900 block">
              How to setup Formspree (Takes 60 seconds):
            </span>
            <ol className="list-decimal pl-4 space-y-1 text-[11px] text-emerald-900">
              <li>Sign up for a free account at <strong>Formspree.io</strong>.</li>
              <li>Click <strong>&quot;+ New Form&quot;</strong>, name it <em>&quot;Premium Perfume Store Orders&quot;</em>, and enter your email address.</li>
              <li>Copy the generated Form ID (e.g. <code>xpzgvnyq</code>) and paste it into the field above.</li>
              <li>Click <strong>&quot;Send Test Alert&quot;</strong> to confirm receipt, then click <strong>&quot;Save Settings&quot;</strong>!</li>
            </ol>
          </div>
        </div>
      </div>
    </form>
  );
}
