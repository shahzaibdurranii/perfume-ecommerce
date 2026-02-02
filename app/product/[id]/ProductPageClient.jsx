"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";

// --- Main Product Page Component ---
export default function ProductPageClient({ product }) {
  // NEW: Handler for WhatsApp button
  const handleOrderOnWhatsApp = () => {
    // TODO: Replace with your client's WhatsApp number (include country code, no + or spaces)
    const phoneNumber = "923322510815"; 

    const message = `Hello, I'm interested in ordering this product:\n\n*Product:* ${product.items}\n*Designer:* ${product.designer}\n*Pack:* ${product.pack}\n\nPlease let me know how to proceed.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="container mt-20 mx-auto max-w-7xl px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* === 1. IMAGE COLUMN === */}
        <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-gray-100 shadow-sm">
          <Image
            src="/images/premium-perfumes.JPG"
            alt={product.items}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* === 2. DETAILS COLUMN === */}
        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            {product.designer}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light text-black">
            {product.items}
          </h1>

          <div className="w-full border-t border-gray-200 my-4"></div>

          {/* --- Key Details Block --- */}
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">Company:</span>
              <span className="font-medium text-black">{product.company}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Code:</span>
              <span className="font-medium text-black">{product.code}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Arabic:</span>
              <span className="font-medium text-black">{product.itemsArabic}</span>
            </div>
          </div>

          <div className="w-full border-t border-gray-200 my-4"></div>

          {/* --- Action Button --- */}
          <div className="flex items-stretch gap-4 mt-6">
            <button
              onClick={handleOrderOnWhatsApp}
              className="flex-1 flex items-center justify-center bg-green-600 text-white font-bold py-3.5 px-6 rounded-sm uppercase tracking-wider transition-all duration-300 hover:bg-green-700"
            >
              <MessageCircle size={20} className="mr-2" />
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}