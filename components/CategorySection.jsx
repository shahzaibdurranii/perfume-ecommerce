"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CategorySection({ categories: dynamicCategories = [] }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const safeCategories = Array.isArray(dynamicCategories) ? dynamicCategories : [];
  const displayCategories = safeCategories.map((c) => ({
    id: c.id,
    name: c.name,
    image: c.image || "/images/premium-perfumes.JPG",
    href: `/categories/${c.slug}`,
  }));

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
  }, [dynamicCategories]);

  if (safeCategories.length === 0) {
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
          Curated Collections
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Shop by Category
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Discover our handcrafted fragrance oils, pure attars, and luxury impression blends
        </p>
      </div>

      {/* Responsive horizontal category rail */}
      <div className="relative">
      <button
        onClick={() => scroll("left")}
        disabled={!canScrollLeft}
        aria-label="Previous categories"
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-[#1f3c2a] hover:text-white transition-all cursor-pointer ${
          !canScrollLeft ? "opacity-0 pointer-events-none" : "opacity-95"
        }`}
      >
        <ChevronLeft size={16} />
      </button>

      <button
        onClick={() => scroll("right")}
        disabled={!canScrollRight}
        aria-label="Next categories"
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-700 hover:bg-[#1f3c2a] hover:text-white transition-all cursor-pointer ${
          !canScrollRight ? "opacity-0 pointer-events-none" : "opacity-95"
        }`}
      >
        <ChevronRight size={16} />
      </button>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex justify-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-2 px-8"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {displayCategories.map((cat) => (
          <Link
            key={cat.id || cat.name}
            href={cat.href}
            prefetch={false}
            className="group flex flex-col items-center text-center cursor-pointer shrink-0 snap-start w-28 sm:w-36 md:w-40 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="w-full aspect-square rounded-lg p-1.5 border border-gray-150 group-hover:border-gray-300 bg-white shadow-2xs group-hover:shadow-md transition-all duration-300">
              <div className="relative w-full h-full rounded-md overflow-hidden bg-gray-50">
                <Image
                  src={cat.image}
                  alt={`${cat.name} — Premium Perfume Store`}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 112px, 160px"
                />
              </div>
            </div>

            <h3 className="mt-2.5 text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-[#1f3c2a] transition-colors line-clamp-2 leading-tight min-h-[2.25rem] flex items-center justify-center">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
