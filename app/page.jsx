import HeroSlider from "@/components/HeroSlider";
import CategorySection from "@/components/CategorySection";
import PerfumeSection from "@/components/PerfumeSection";
import { products } from "@/data/products";
import PromoBanner from "@/components/PromoBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
export default function Home() {
  const menPerfumes = products.filter((p) => p.category === "men");
  const womenPerfumes = products.filter((p) => p.category === "women");
  const unisexPerfumes = products.filter((p) => p.category === "unisex");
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
