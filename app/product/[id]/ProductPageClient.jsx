"use client";

import { useState } from "react";
import Image from "next/image";
import { useShop } from "@/context/ShopContext";
import {
  Star,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Undo2,
  Sparkles,
  Leaf,
  BookOpen,
  MessageCircle, // NEW: Added for WhatsApp button
} from "lucide-react";

// --- Star Rating Component (No changes) ---
const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={18}
        className={i < Math.floor(rating) ? "fill-black text-black" : "text-gray-300"}
      />
    ))}
    <span className="text-sm text-gray-600 ml-1">({rating.toFixed(1)})</span>
  </div>
);

// --- Main Product Page Component ---
export default function ProductPageClient({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.size[0]);
  const [quantity, setQuantity] = useState(1);
  // REMOVED: const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // CHANGED: Removed addToCart from context
  const { toggleFavorite, isItemFavorite } = useShop();
  const isFavorite = isItemFavorite(product.id);

  // REMOVED: handleAddToCart function

  // NEW: Handler for WhatsApp button
  const handleOrderOnWhatsApp = () => {
    // TODO: Replace with your client's WhatsApp number (include country code, no + or spaces)
    const phoneNumber = "923307038548"; 

    const message = `Hello, I'm interested in ordering this product:\n\n*Product:* ${product.name}\n*Size:* ${selectedSize}\n*Quantity:* ${quantity}\n\nPlease let me know how to proceed.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product.id);
  };

  const incrementQuantity = () => {
    setQuantity((q) => (q < product.stock ? q + 1 : q));
  };
  
  const decrementQuantity = () => {
    setQuantity((q) => (q > 1 ? q - 1 : 1));
  };

  const getStockStatus = () => {
    if (product.stock === 0) {
      return <span className="text-sm font-medium text-red-600">Out of Stock</span>;
    }
    if (product.stock < 10) {
      return <span className="text-sm font-medium text-yellow-600">Low Stock ({product.stock} left)</span>;
    }
    return <span className="text-sm font-medium text-green-600">In Stock</span>;
  };

  return (
    <div className="container mt-20 mx-auto max-w-7xl px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* === 1. IMAGE COLUMN (No changes) === */}
        <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-gray-100 shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* === 2. DETAILS COLUMN === */}
        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-widest text-gray-500">
            {product.brand}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-light text-black">
            {product.name}
          </h1>
          <div className="flex items-center justify-between">
            <p className="text-3xl font-semibold text-black">PKR {product.price.toFixed(2)}</p>
            <StarRating rating={product.rating} />
          </div>
          <p className="text-gray-700 leading-relaxed text-base">
            {product.description}
          </p>

          <div className="w-full border-t border-gray-200 my-4"></div>

          {/* --- Key Details Block (No changes) --- */}
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">Scent Type:</span>
              <span className="font-medium text-black">{product.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Top Notes:</span>
              <span className="font-medium text-black text-right max-w-xs truncate">
                {product.topNotes.join(", ")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Availability:</span>
              {getStockStatus()}
            </div>
          </div>

          <div className="w-full border-t border-gray-200 my-4"></div>

          {/* --- Size Selector (No changes) --- */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Size
            </label>
            <div className="flex flex-wrap gap-3">
              {product.size.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 px-5 border rounded-sm transition-all duration-200
                    ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* --- Quantity Selector (No changes) --- */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Quantity
            </label>
            <div className="flex items-center border border-gray-300 rounded-sm w-fit">
              <button onClick={decrementQuantity} className="p-3 text-gray-600 hover:bg-gray-100 disabled:opacity-50" disabled={quantity === 1}>
                <Minus size={16} />
              </button>
              <span className="px-6 text-lg font-medium select-none">{quantity}</span>
              <button onClick={incrementQuantity} className="p-3 text-gray-600 hover:bg-gray-100 disabled:opacity-50" disabled={quantity === product.stock}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* --- CHANGED: Action Buttons --- */}
          <div className="flex items-stretch gap-4 mt-6">
            <button
              onClick={handleOrderOnWhatsApp}
              disabled={product.stock === 0}
              className={`flex-1 flex items-center justify-center bg-green-600 text-white font-bold py-3.5 px-6 rounded-sm uppercase tracking-wider
                        transition-all duration-300 hover:bg-green-700
                        disabled:bg-gray-400`}
            >
              {product.stock === 0 ? "Out of Stock" : (
                <>
                  <MessageCircle size={20} className="mr-2" />
                  Order on WhatsApp
                </>
              )}
            </button>
            <button
              onClick={handleToggleFavorite}
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className="p-4 border border-gray-300 rounded-sm text-gray-500 hover:bg-gray-100 transition-all"
            >
              <Heart
                size={20}
                className={`transition-all ${
                  isFavorite ? "fill-red-500 text-red-500" : "text-gray-500"
                }`}
              />
            </button>
          </div>

          {/* --- CHANGED: Trust Signals --- */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-gray-600">
              <Truck size={20} />
              <span className="text-sm">Free shipping on orders over PKR 500</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <ShieldCheck size={20} />
              <span className="text-sm">100% Authentic Guarantee</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Undo2 size={20} />
              <span className="text-sm">30-day return policy</span>
            </div>
          </div>

        </div>
      </div>

      {/* === 3. FULL-WIDTH TABS SECTION (No changes) === */}
      <div className="mt-20 pt-10 border-t border-gray-200">
        
        {/* --- Tab Headers --- */}
        <div className="flex gap-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("description")}
            className={`py-3 text-lg font-medium transition-all
              ${activeTab === "description"
                ? "text-black border-b-2 border-black"
                : "text-gray-500 hover:text-black"
              }`}
          >
            <BookOpen size={20} className="inline mr-2" /> Description
          </button>
          <button
            onClick={() => setActiveTab("scent")}
            className={`py-3 text-lg font-medium transition-all
              ${activeTab === "scent"
                ? "text-black border-b-2 border-black"
                : "text-gray-500 hover:text-black"
              }`}
          >
            <Leaf size={20} className="inline mr-2" /> Scent Profile
          </button>
          <button
            onClick={() => setActiveTab("usage")}
            className={`py-3 text-lg font-medium transition-all
              ${activeTab === "usage"
                ? "text-black border-b-2 border-black"
                : "text-gray-500 hover:text-black"
              }`}
          >
            <Sparkles size={20} className="inline mr-2" /> How to Use
          </button>
        </div>

        {/* --- Tab Content --- */}
        <div className="py-8 text-gray-700 leading-relaxed">
          {activeTab === "description" && (
            <p>{product.longDescription}</p>
          )}
          {activeTab === "scent" && (
            <div>
              <h3 className="text-lg font-semibold text-black mb-3">Top Notes</h3>
              <p>The first impression of the fragrance. These notes are light and evaporate quickly.</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                {product.topNotes.map(note => <li key={note}>{note}</li>)}
              </ul>
            </div>
          )}
          {activeTab === "usage" && (
            <div className="space-y-4">
              <p>Apply to pulse points for a long-lasting scent. These areas, where blood flows closer to the skin, radiate heat and help diffuse the fragrance.</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Wrists (avoid rubbing them together)</li>
                <li>Neck and behind the ears</li>
                <li>Inside the elbows</li>
                <li>Behind the knees</li>
              </ul>
              <p>For a lighter application, spray into the air and walk through the mist.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}