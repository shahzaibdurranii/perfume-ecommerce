"use client";
import Link from "next/link";
// CHANGED: Removed Check, added MessageSquare
import { Heart, ChevronLeft, ChevronRight, MessageSquare, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useShop } from "@/context/ShopContext";

// --- PerfumeCard Component (UPDATED) ---
const PerfumeCard = ({ product, priority }) => {
  const { toggleFavorite, isItemFavorite } = useShop();
  const isFavorited = isItemFavorite(product.srNo);

  const handleOrderOnWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const phoneNumber = "923322510815"; 
    
    
    
    const message = `Hello, I'm interested in ordering this product:\n\n*Product:* ${product.items}\n*Designer:* ${product.designer}\n*Pack:* ${product.pack}\n\nPlease let me know how to proceed.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative shrink-0 w-56 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <button
        onClick={() => toggleFavorite(product.srNo)}
        className="absolute top-3 right-3 z-10"
        aria-label="Toggle favorite"
      >
        <Heart
          size={22}
          className={`transition ${
            isFavorited
              ? "fill-red-500 text-red-500"
              : "text-gray-400 hover:text-gray-600"
          }`}
        />
      </button>

      <Link href={`/product/${product.srNo}`} className="flex flex-col flex-1">
        <div className="relative w-full h-56">
          <Image
            src="/images/premium-perfumes.JPG"
            alt={product.items}
            fill
            className="rounded-t-xl object-cover"
            sizes="224px"
            priority={priority}
          />
        </div>

        <div className="p-3 flex flex-col flex-1">
          <span className="text-xs uppercase font-medium text-gray-500">{product.designer}</span>
          <h3 className="font-semibold text-gray-900 truncate mt-1">
            {product.items}
          </h3>
          
          <div className="flex-1"></div>

          <button
            onClick={handleOrderOnWhatsApp}
            className="mt-2.5 w-full flex items-center justify-center text-sm font-medium py-2 px-3 rounded-md transition-colors duration-200 bg-green-600 text-white hover:bg-green-700"
            aria-label="Order on WhatsApp"
          >
            <MessageCircle size={16} className="mr-1.5" />
            Order on WhatsApp
          </button>
        </div>
      </Link>
    </div>
  );
};


// --- PerfumeSection Component (No changes needed) ---
export default function PerfumeSection({ title, items, href }) {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScroll();
      container.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      return () => {
        container.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, [items]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.75;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative pl-4 md:px-6 md:py-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <Link
          href={href} 
          className="text-sm text-gray-500 hover:text-black transition px-4"
        >
          View All →
        </Link>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute top-1/2 left-0 -translate-y-1/2 z-10
                      hidden md:flex items-center justify-center
                      h-10 w-10 bg-white/80 backdrop-blur-sm rounded-full shadow-md
                      hover:bg-white transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} className="text-black" />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollPadding: "0 2.75rem" }}
        >
          {items.map((product, index) => (
            <PerfumeCard
              key={product.srNo}
              product={product}
              priority={index < 2}
            />
          ))}
        </div>

        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute top-1/2 right-0 -translate-y-1/2 z-10
                      hidden md:flex items-center justify-center
                      h-10 w-10 bg-white/80 backdrop-blur-sm rounded-full shadow-md
                      hover:bg-white transition-all"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} className="text-black" />
          </button>
        )}
      </div>
    </section>
  );
}