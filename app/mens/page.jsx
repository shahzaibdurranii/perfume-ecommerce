// This file can be a Server Component since it just renders other components
import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";

export default function MensPage() {
  return (
    <div>
      {/* === MEN'S HERO SECTION === */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center text-center text-white bg-gray-900">
        {/* === BACKGROUND IMAGE === */}
        {/* REPLACE THIS: Use a high-quality image representing men's style/fragrance */}
        {/* Suggestions: Dark wood texture, cityscape, leather details, abstract lines */}
        <Image
          src="/images/mens.jpg" // <<< REPLACE with your high-res image
          alt="Sophisticated background for Men's Perfume Collection"
          layout="fill"
          objectFit="cover"
          className="z-0 opacity-30" // Lower opacity for dark bg
          priority 
        />
        
        {/* Hero Text */}
        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-white">
            Men's Collection
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Explore bold, refined, and powerful fragrances crafted for the
            modern man.
          </p>
        </div>
      </section>

      {/* === PRODUCT GRID (Filtered for Men) === */}
      {/* We pass the 'defaultCategory' prop to our reusable component */}
      <ProductGrid defaultCategory="men" />
    </div>
  );
}