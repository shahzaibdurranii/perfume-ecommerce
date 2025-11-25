"use client";
import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

const images = [
  { src: "/images/hero1.jpg", title: "New Arrivals", desc: "Shop the latest trends" },
  {
    src: "/images/hero2.jpg",
    title: "Autumn Collection",
    desc: "Cozy styles for the season",
  },
  {
    src: "/images/hero3.jpg",
    title: "Exclusive Deals",
    desc: "Up to 50% off selected items",
  },
];

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const updateIndex = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", updateIndex);
    updateIndex();

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="relative w-full  overflow-hidden">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {images.map((item, idx) => (
            <div
              key={idx}
              className="embla__slide relative min-w-full h-[50vh] flex items-center justify-center"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover"
                priority={idx === 0}
              />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative text-center  text-white z-10 px-4">
                <h2 className="text-4xl md:text-6xl font-serif font-light mb-4">
                  {item.title}
                </h2>
                <p className="text-lg md:text-xl mb-6">{item.desc}</p>
                <button className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      {/* Dot Indicators */}
      <div className="absolute bottom-6 w-full flex justify-center space-x-2 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => emblaApi && emblaApi.scrollTo(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              selectedIndex === idx ? "bg-white w-4" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
