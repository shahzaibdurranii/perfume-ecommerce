import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";

export default function UnisexPage() {
  return (
    <div>
      {/* === UNISEX HERO SECTION === */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center text-center text-black bg-white">
        {/* === BACKGROUND IMAGE === */}
        {/* REPLACE THIS: Use a high-quality, modern/minimalist/abstract image */}
        <Image
          src="/images/unisex.jpg" // <<< REPLACE with your high-res image
          alt="Modern background for Unisex Perfume Collection"
          layout="fill"
          objectFit="cover"
          className="z-0 opacity-20"
          priority 
        />
        
        {/* Hero Text */}
        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-black">
            Unisex Collection
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Browse innovative scents designed for everyone, defying tradition.
          </p>
        </div>
      </section>

      {/* === PRODUCT GRID (Filtered for Unisex) === */}
      <ProductGrid defaultCategory="unisex" />
    </div>
  );
}