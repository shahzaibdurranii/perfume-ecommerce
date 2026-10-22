"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import BrandCard from "@/components/BrandCard";

export default function BrandSection({ brands = [], totalBrandCount = brands.length }) {
  const safeBrands = Array.isArray(brands) ? brands : [];
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Display top 8 brands in desktop luxury grid, up to 12 in mobile scroller
  const mobileBrands = safeBrands.slice(0, 12);
  const desktopBrands = safeBrands.slice(0, 8);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [brands]);

  if (safeBrands.length === 0) {
    return null;
  }

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = direction === "left" ? -240 : 240;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    setTimeout(checkScroll, 300);
  };

  return (
    <section className="py-6 sm:py-14 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Centered Section Header — Consistent with All Homepage Sections */}
      <div className="text-center mb-5 sm:mb-10 max-w-2xl mx-auto">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a] block mb-1">
          Prestigious Fragrance Houses
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Shop by Brand
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Explore authentic impressions and inspired perfume oils from world-renowned perfumers
        </p>
      </div>

      {/* MOBILE ONLY: 1-Row Horizontal Touch Scroller with Handles */}
      <div className="relative md:hidden">
        {/* Floating Left Arrow Handle */}
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          aria-label="Previous brands"
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-[#1f3c2a] hover:text-white transition-all cursor-pointer ${
            !canScrollLeft ? "opacity-0 pointer-events-none" : "opacity-95"
          }`}
        >
          <ChevronLeft size={16} />
        </button>

        {/* Floating Right Arrow Handle */}
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          aria-label="Next brands"
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-[#1f3c2a] hover:text-white transition-all cursor-pointer ${
            !canScrollRight ? "opacity-0 pointer-events-none" : "opacity-95"
          }`}
        >
          <ChevronRight size={16} />
        </button>

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex items-stretch gap-3.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-2 px-2"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {mobileBrands.map((brand) => (
            <div
              key={brand.id || brand.slug}
              className="w-[195px] shrink-0 snap-start flex flex-col"
            >
              <BrandCard brand={brand} />
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP ONLY: Balanced 4-Column Luxury Grid */}
      <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-6 scroll-reveal-group">
        {desktopBrands.map((brand) => (
          <BrandCard key={brand.id || brand.slug} brand={brand} />
        ))}
      </div>

      {/* Centered View All Brands Action Link (Consistent on Mobile & Desktop) */}
      <div className="mt-6 sm:mt-8 text-center">
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#1f3c2a] text-[#1f3c2a] hover:bg-[#1f3c2a] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 group"
        >
          <span>View All Brands ({totalBrandCount})</span>
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
