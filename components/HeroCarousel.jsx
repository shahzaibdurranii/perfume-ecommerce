"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DEFAULT_SLIDES = [
  {
    id: "default-1",
    title: "The Art of Fine Fragrance",
    subtitle: "Artisanal Perfumery & Signature Scents",
    description:
      "325+ authentic perfume oils and designer impressions. Experience unmatched longevity and sophistication at Pakistan's premier perfume house.",
    badgeText: "Pure Artisanal Essences",
    image: "/images/hero1.jpg",
    ctaText: "Explore Collection",
    ctaLink: "/products",
    secondaryCtaText: "Visit Our Store",
    secondaryCtaLink: "/store",
  },
  {
    id: "default-2",
    title: "Royal Attar & Concentrated Oils",
    subtitle: "Distilled from Rare Woods & Organic Florals",
    description:
      "Long-lasting non-alcoholic concentrated perfume oils and pure attars crafted for prestige, daily wear, and spiritual elevation.",
    badgeText: "100% Pure Non-Alcoholic Oils",
    image: "/images/hero2.jpg",
    ctaText: "Shop Attars & Oils",
    ctaLink: "/products",
    secondaryCtaText: "Explore Brands",
    secondaryCtaLink: "/brands",
  },
  {
    id: "default-3",
    title: "World-Class Impressions & Luxury Houses",
    subtitle: "Designer & Niche Fragrance Recreations",
    description:
      "Indulge in impressions of celebrated perfumes with exceptional projection and sillage, expertly blended at Bottle Gali, Karachi.",
    badgeText: "Uncompromising Quality",
    image: "/images/hero3.jpg",
    ctaText: "Browse Brands",
    ctaLink: "/brands",
    secondaryCtaText: "View Full Store",
    secondaryCtaLink: "/store",
  },
];

export default function HeroCarousel({ slides = [] }) {
  const activeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  }, [activeSlides.length]);

  // Autoplay timer
  useEffect(() => {
    if (isPaused || activeSlides.length <= 1) return;
    const interval = setInterval(nextSlide, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, activeSlides.length]);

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
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  }

  return (
    <section
      className="relative w-full h-[70vh] min-h-[520px] max-h-[720px] overflow-hidden bg-[var(--color-charcoal)] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Promotional Hero Carousel"
    >
      {/* Slides */}
      {activeSlides.map((slide, index) => {
        const isCurrent = index === currentIndex;
        return (
          <div
            key={slide.id || index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isCurrent ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image with Dark Vignette */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className={`object-cover transition-transform duration-10000 ease-out will-change-transform ${
                  isCurrent ? "scale-108" : "scale-100"
                }`}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/85" />
              <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Slide Content */}
            <div className="relative z-20 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center">
              {slide.badgeText && (
                <div className="inline-flex items-center px-3.5 py-1 bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/40 rounded-full mb-5 backdrop-blur-xs animate-fade-in">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-gold-light)] font-semibold">
                    {slide.badgeText}
                  </span>
                </div>
              )}

              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light text-white leading-tight drop-shadow-lg max-w-4xl">
                {slide.title}
              </h1>

              {slide.subtitle && (
                <p className="text-[var(--color-gold)] text-xs sm:text-sm tracking-[0.2em] uppercase mt-3 font-medium">
                  {slide.subtitle}
                </p>
              )}

              <div className="luxury-divider !my-5 !w-24 mx-auto" />

              {slide.description && (
                <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-sm font-light">
                  {slide.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {slide.ctaText && slide.ctaLink && (
                  <Link
                    href={slide.ctaLink}
                    className="btn-luxury btn-luxury-gold shadow-lg hover:scale-105 transition-all text-xs sm:text-sm"
                  >
                    {slide.ctaText}
                  </Link>
                )}

                {slide.secondaryCtaText && slide.secondaryCtaLink && (
                  <Link
                    href={slide.secondaryCtaLink}
                    className="btn-luxury btn-luxury-outline !text-white !border-white/40 hover:!border-[var(--color-gold)] hover:!text-[var(--color-gold)] backdrop-blur-xs text-xs sm:text-sm transition-all"
                  >
                    {slide.secondaryCtaText}
                  </Link>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows (if > 1 slide) */}
      {activeSlides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/30 hover:bg-black/70 text-white/75 hover:text-white border border-white/10 hover:border-[var(--color-gold)]/60 transition-all backdrop-blur-xs cursor-pointer focus:outline-none"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/30 hover:bg-black/70 text-white/75 hover:text-white border border-white/10 hover:border-[var(--color-gold)]/60 transition-all backdrop-blur-xs cursor-pointer focus:outline-none"
            aria-label="Next Slide"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-0 right-0 z-30 flex items-center justify-center gap-2">
            {activeSlides.map((_, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none ${
                    isCurrent
                      ? "w-8 h-2 bg-[var(--color-gold)] shadow-md"
                      : "w-2 h-2 bg-white/40 hover:bg-white/80"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
