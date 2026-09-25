"use client";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const PerfumeCard = ({ product, priority }) => {
  const handleOrderOnWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const phoneNumber = "923322510815";
    const message = `Hello, I'm interested in ordering this product:\n\n*Product:* ${product.items}\n*Designer:* ${product.designer}\n*Pack:* ${product.pack}\n\nPlease let me know how to proceed.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative shrink-0 w-56 luxury-card flex flex-col">
      <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
        <div className="relative w-full h-56">
          <Image
            src="/images/premium-perfumes.JPG"
            alt={`${product.items} by ${product.designer} — authentic perfume oil at Premium Perfume Store Karachi`}
            fill
            className="object-cover"
            sizes="224px"
            priority={priority}
          />
        </div>
        <div className="p-4 flex flex-col flex-1">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-gold)] font-medium">
            {product.designer}
          </span>
          <h3 className="text-sm font-medium text-[var(--color-text)] truncate mt-1">
            {product.items}
          </h3>
          <div className="flex-1" />
          <button
            onClick={handleOrderOnWhatsApp}
            className="mt-3 w-full flex items-center justify-center text-xs font-medium py-2 px-3 transition-colors duration-200 bg-[var(--color-whatsapp)] text-white hover:bg-green-700 tracking-wide"
            aria-label="Order on WhatsApp"
          >
            <WhatsAppIcon size={14} className="mr-1.5" />
            Order on WhatsApp
          </button>
        </div>
      </Link>
    </div>
  );
};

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
    <section className="relative pl-4 md:px-6 py-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-6 pr-4 md:pr-0">
        <div>
          <h2 className="text-2xl font-serif font-light text-[var(--color-text)]">
            {title}
          </h2>
        </div>
        <Link
          href={href}
          className="text-xs tracking-[0.15em] uppercase text-[var(--color-gold)] hover:text-[var(--color-espresso)] transition-colors"
        >
          View All &rarr;
        </Link>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute top-1/2 left-0 -translate-y-1/2 z-10
                      hidden md:flex items-center justify-center
                      h-10 w-10 bg-white border border-[var(--color-border)] shadow-sm
                      hover:border-[var(--color-gold)] transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} className="text-[var(--color-text)]" />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide pb-4"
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
                      h-10 w-10 bg-white border border-[var(--color-border)] shadow-sm
                      hover:border-[var(--color-gold)] transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} className="text-[var(--color-text)]" />
          </button>
        )}
      </div>
    </section>
  );
}