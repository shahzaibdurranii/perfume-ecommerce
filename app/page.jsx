import HeroSlider from "@/components/HeroSlider";
import CategorySection from "@/components/CategorySection";
import PerfumeSection from "@/components/PerfumeSection";
import { products } from "@/data/products";
import PromoBanner from "@/components/PromoBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
export default function Home() {
  // Since the catalog data doesn't have categories, show first 20 products for each section
  const menPerfumes = products.slice(0, 20);
  const womenPerfumes = products.slice(20, 40);
  const unisexPerfumes = products.slice(40, 60);
  return (
    <main>
      <HeroSlider />
      <CategorySection />
      <PerfumeSection title="Men Perfumes" items={menPerfumes} href="/mens" />
      <PerfumeSection
        title="Women Perfumes"
        items={womenPerfumes}
        href="/womens"
      />
      <PerfumeSection
        title="Unisex Perfumes"
        items={unisexPerfumes}
        href="/unisex"
      />
      <div className="px-4 md:px-6 ">
        <PromoBanner />
      </div>
      <WhyChooseUs />
    </main>
  );
}

// hey new commit
