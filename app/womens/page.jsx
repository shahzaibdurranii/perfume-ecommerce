import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";

export default function WomensPage() {
  return (
    <div>
      {/* === WOMEN'S HERO SECTION === */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center text-center text-black bg-gray-50">
        {/* === BACKGROUND IMAGE === */}
        {/* REPLACE THIS: Use a high-quality, light/floral/elegant image */}
        <Image
          src="/images/womens.jpg" // <<< REPLACE with your high-res image
          alt="Elegant background for Women's Perfume Collection"
          layout="fill"
          objectFit="cover"
          className="z-0 opacity-40"
          priority 
        />
        
        {/* Hero Text */}
        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 text-black">
            Women's Collection
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Discover elegant, captivating, and timeless perfumes designed for
            her.
          </p>
        </div>
      </section>

      {/* === PRODUCT GRID (Filtered for Women) === */}
      <ProductGrid defaultCategory="women" />
    </div>
  );
}