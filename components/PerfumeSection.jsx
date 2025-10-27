"use client";
import Link from "next/link";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useShop } from "@/context/ShopContext"; // 1. Import the global context hook

export default function PerfumeSection({ title, items }) {
  // --- REMOVED ---
  // const [favorites, setFavorites] = useState([]);
  // We no longer need local state for favorites.

  // 2. Get the global functions and state from the context
  const { toggleFavorite, isItemFavorite } = useShop();

  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // --- REMOVED ---
  // const toggleFavorite = (id) => { ... }
  // We no longer need the local toggle function.

  // --- (All scroll logic remains the same) ---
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
          href={`/${title.toLowerCase()}`} // e.g., /mens, /womens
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
          {items.map((product, index) => {
            // 3. Check if *this* product is favorited using the global state
            const isFavorited = isItemFavorite(product.id);

            return (
              <div
                key={product.id}
                className="relative shrink-0 w-56 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300"
              >
                <button
                  // 4. Use the global toggleFavorite function
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-3 right-3 z-10"
                  aria-label="Toggle favorite"
                >
                  <Heart
                    size={22}
                    className={`transition ${
                      // 5. Use the global isFavorited variable to set the style
                      isFavorited
                        ? "fill-red-500 text-red-500"
                        : "text-white hover:text-gray-600"
                    }`}
                  />
                </button>

                <Link href={`/product/${product.id}`}>
                  <div className="relative w-full h-56">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="rounded-t-xl object-cover"
                      sizes="224px"
                      priority={index < 2}
                    />
                  </div>

                  <div className="p-3">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {product.description ||
                        "Luxurious fragrance that lasts long."}
                    </p>
                    <p className="text-lg font-semibold mt-2 text-black">
                      PKR {product.price}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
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