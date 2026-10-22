"use client";

import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function StickyWhatsApp({ initialSettings = null }) {
  const whatsappNumber = initialSettings?.whatsappNumber || "923322510815";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center"
    >
      <span
        className="bg-white text-gray-800 text-sm font-medium
                   px-4 py-2 rounded-l-full shadow-lg
                   transition-all duration-300 ease-in-out
                   transform origin-right whitespace-nowrap
                   opacity-0 scale-0 -translate-x-4
                   group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0"
      >
        Chat with us
      </span>
      <div
        className="bg-[var(--color-whatsapp)] text-white p-3.5 rounded-full
                   shadow-lg transition-all duration-300
                   group-hover:bg-green-600 group-hover:scale-110 flex items-center justify-center"
      >
        <WhatsAppIcon size={26} />
      </div>
    </a>
  );
}