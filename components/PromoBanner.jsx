"use client";
import Image from "next/image";
import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="relative w-full h-[250px] sm:h-[350px] lg:h-[450px] overflow-hidden my-8 max-w-7xl mx-auto  rounded-2xl">
      {/* Background Image */}
      <Image
        src="/images/banner.jpg"
        alt="Luxury Perfume Banner"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-semibold mb-4 tracking-wide leading-tight font-serif ">
          Discover Your Signature Scent
        </h2>
        <p className="text-sm sm:text-lg lg:text-xl mb-6 max-w-2xl text-gray-200">
          Explore our exclusive range of luxury perfumes, crafted for elegance, passion, and unforgettable moments.
        </p>

        {/* Custom Button */}
        <Link
          href="/products"
          className="bg-white text-black font-medium text-sm sm:text-base px-6 py-2 sm:px-8 sm:py-3 rounded-full shadow-md hover:bg-gray-200 transition"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
