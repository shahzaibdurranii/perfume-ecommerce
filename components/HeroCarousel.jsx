"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const DEFAULT_SLIDES = [
  {
    id: "hero-1",
    image: "/images/hero1.jpg?v=3",
    alt: "300+ Premium Perfume Oils Available",
  },
  {
    id: "hero-2",
    image: "/images/hero2.jpg?v=3",
    alt: "Everything for Perfume Businesses",
  },
];

export default function HeroCarousel({ initialSlides = [] }) {
  const slides = initialSlides && initialSlides.length > 0 ? initialSlides : DEFAULT_SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Autoplay timer every 5 seconds
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, slides.length]);

  // Touch swipe support for mobile
  function handleTouchStart(e) {
    touchStartX.current = e.targetTouches[0].clientX;
  }

  function handleTouchMove(e) {
    touchEndX.current = e.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    } else if (diff < -50) {
      setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  }

  return (
    /* Full-bleed edge-to-edge hero slider matching AM Fragrances — balanced height so it doesn't take over full screen height */
    <section
      className="relative w-full aspect-[1920/630] overflow-hidden bg-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Hero Banners"
    >
      {/* Full-width edge-to-edge banner slides */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => {
          const isCurrent = index === currentIndex;
          const slideImage = slide.image;
          const slideAlt = slide.title || slide.alt || "Perfume Banner";
          const slideLink = slide.ctaLink?.trim() ? slide.ctaLink.trim() : null;

          const imageElement = (
            <Image
              src={slideImage}
              alt={slideAlt}
              fill
              unoptimized
              priority={index === 0}
              className="object-cover object-center w-full h-full"
              sizes="100vw"
            />
          );

          return (
            <div
              key={slide.id || index}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isCurrent ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {slideLink ? (
                <Link href={slideLink} className="block w-full h-full">
                  {imageElement}
                </Link>
              ) : (
                imageElement
              )}
            </div>
          );
        })}
      </div>

      {/* Clean Bottom Dot Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-2.5 sm:bottom-4 left-0 right-0 z-20 flex items-center justify-center gap-2">
          {slides.map((_, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                  isCurrent
                    ? "w-5 sm:w-6 h-1.5 sm:h-2 bg-[#1f3c2a] shadow-xs"
                    : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-gray-300/80 hover:bg-gray-500"
                }`}
                aria-label={`Go to banner ${idx + 1}`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
