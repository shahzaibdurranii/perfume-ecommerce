import { unstable_cache } from "next/cache";
import HeroCarousel from "@/components/HeroCarousel";
import CategorySection from "@/components/CategorySection";
import BrandSection from "@/components/BrandSection";
import FeaturedCategorySection from "@/components/FeaturedCategorySection";
import DynamicFeaturedProducts from "@/components/DynamicFeaturedProducts";
import DynamicTestimonials from "@/components/DynamicTestimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import HomepageSEOContent from "@/components/HomepageSEOContent";
import VisitStoreCTA from "@/components/VisitStoreCTA";
import { SITE_CONFIG } from "@/lib/seo";
import prisma from "@/lib/prisma";

// Storefront content is refreshed by admin mutations via revalidatePath/revalidateTag.
export const revalidate = 86400;

export const metadata = {
  title: "Perfume Price in Pakistan | Original & Impression Perfumes Karachi",
  description:
    "Check perfume price in Pakistan for original-style scents, impressions, clone perfumes and attar at Premium Perfume Store, Bottle Gali Saddar Karachi. Buy for men, women and unisex wear via WhatsApp.",
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  openGraph: {
    title: "Perfume Price in Pakistan | Premium Perfume Store Karachi",
    description:
      "Compare original-style perfume oils, impressions, clone fragrances and attar for men and women in Karachi. Visit Bottle Gali Saddar or order across Pakistan.",
    url: SITE_CONFIG.domain,
    type: "website",
  },
};

const getCachedHomepageData = unstable_cache(
  async () => {
    let heroSlides = [];
    let categories = [];
    let brands = [];
    let totalBrandCount = 0;
    let featuredCategories = [];
    let featuredProducts = [];
    let bestSellerProducts = [];
    let newArrivalProducts = [];
    let testimonials = [];

    try {
      let rawFeaturedCategories = [];

      // Step 1: Fetch metadata (hero slides, categories, brands, testimonials) in lightweight parallel queries
      [
        heroSlides,
        categories,
        brands,
        totalBrandCount,
        rawFeaturedCategories,
        testimonials,
      ] = await Promise.all([
        prisma.heroSlide.findMany({
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          take: 12,
          select: {
            id: true,
            title: true,
            subtitle: true,
            description: true,
            badgeText: true,
            image: true,
            mobileImage: true,
            ctaText: true,
            ctaLink: true,
            secondaryCtaText: true,
            secondaryCtaLink: true,
            sortOrder: true,
          },
        }),
        prisma.category.findMany({
          where: { isActive: true, parentId: null },
          orderBy: { sortOrder: "asc" },
          take: 6,
        }),
        prisma.brand.findMany({
          where: { isActive: true },
          orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
          take: 12,
          include: {
            _count: {
              select: { products: true },
            },
          },
        }),
        prisma.brand.count({
          where: { isActive: true },
        }),
        prisma.category.findMany({
          where: { isActive: true, featured: true },
          select: {
            id: true,
            name: true,
            slug: true,
            image: true,
            description: true,
            seoDescription: true,
            sortOrder: true,
            children: {
              where: { isActive: true },
              select: { id: true },
            },
          },
          orderBy: { sortOrder: "asc" },
        }),
        prisma.testimonial.findMany({
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
          take: 6,
          select: {
            id: true,
            name: true,
            designation: true,
            company: true,
            image: true,
            content: true,
            rating: true,
          },
        }),
      ]);

      // Collect all category IDs needed across all featured category showcases (parents + child subcategories)
      const allFeaturedCategoryIds = rawFeaturedCategories.flatMap((cat) => [
        cat.id,
        ...(cat.children?.map((c) => c.id) || []),
      ]);

      const categoryProductCounts = await prisma.product.groupBy({
        by: ["categoryId"],
        where: {
          categoryId: { in: allFeaturedCategoryIds },
          status: "PUBLISHED",
          isActive: true,
        },
        _count: { _all: true },
      });
      const categoryCountMap = new Map(
        categoryProductCounts.map((entry) => [entry.categoryId, entry._count._all])
      );

      // Step 2: Fetch ALL relevant products for the entire homepage in ONE SINGLE database query
      const allHomepageProducts = await prisma.product.findMany({
        where: {
          status: "PUBLISHED",
          isActive: true,
          OR: [
            { featured: true },
            { isBestSeller: true },
            { isNewArrival: true },
            ...(allFeaturedCategoryIds.length > 0
              ? [{ categoryId: { in: allFeaturedCategoryIds } }]
              : []),
          ],
        },
        take: 48,
        include: {
          images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
          variants: {
            where: { isActive: true },
            orderBy: { price: "asc" },
            select: { id: true, price: true, stock: true },
          },
          category: { select: { id: true, name: true, slug: true } },
          brand: { select: { id: true, name: true, slug: true } },
          reviews: { where: { status: "APPROVED" }, select: { rating: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      // Distribute products into their respective storefront sections in memory
      featuredProducts = allHomepageProducts.filter((p) => p.featured).slice(0, 8);
      bestSellerProducts = allHomepageProducts.filter((p) => p.isBestSeller).slice(0, 8);
      newArrivalProducts = allHomepageProducts.filter((p) => p.isNewArrival).slice(0, 8);

      if (featuredProducts.length === 0 && allHomepageProducts.length > 0) {
        featuredProducts = allHomepageProducts.slice(0, 8);
      }

      featuredCategories = rawFeaturedCategories.map((cat) => {
        const allowedCategoryIds = new Set([cat.id, ...(cat.children?.map((c) => c.id) || [])]);
        const matchingCategoryProducts = allHomepageProducts.filter(
          (p) => p.categoryId && allowedCategoryIds.has(p.categoryId)
        );

        return {
          ...cat,
          products: matchingCategoryProducts.slice(0, 8),
          _count: {
            products: Array.from(allowedCategoryIds).reduce(
              (total, categoryId) => total + (categoryCountMap.get(categoryId) || 0),
              0
            ),
          },
        };
      });
    } catch (err) {
      console.error("Home page Prisma query error:", err);
    }

    return {
      heroSlides,
      categories,
      brands,
      totalBrandCount,
      featuredCategories,
      featuredProducts,
      bestSellerProducts,
      newArrivalProducts,
      testimonials,
    };
  },
  ["homepage-full-data"],
  { revalidate: 86400, tags: ["homepage", "products", "categories", "brands", "hero", "testimonials"] }
);

export default async function Home() {
  const {
    heroSlides,
    categories,
    brands,
    totalBrandCount,
    featuredCategories,
    featuredProducts,
    bestSellerProducts,
    newArrivalProducts,
    testimonials,
  } = await getCachedHomepageData();

  return (
    <div className="space-y-0 sm:space-y-6">
      {/* 1. High-Speed Hero Carousel (Dynamic from Admin, Pre-rendered with Zero Skeletons) */}
      <HeroCarousel initialSlides={heroSlides} />

      {/* 2. Shop by Category (Only active DB categories) */}
      <CategorySection categories={categories} />

      {/* 3. Shop by Brand (Only active DB brands) */}
      <BrandSection brands={brands} totalBrandCount={totalBrandCount} />

      {/* 4. Featured Category Showcases */}
      {featuredCategories.map((category) => (
        <FeaturedCategorySection key={category.id} category={category} />
      ))}

      {/* 5. Dynamic Featured Creations from Database */}
      {featuredProducts.length > 0 && (
        <DynamicFeaturedProducts
          products={featuredProducts}
          title="Featured Creations"
          subtitle="Handcrafted essences, pure attars, and luxury artisan bottles"
          badgeText="Curated Releases"
          viewAllHref="/products"
          viewAllText="View All Products"
        />
      )}

      {/* 6. Dynamic Best Sellers (Strictly de-duplicated - no repetition) */}
      {bestSellerProducts.length > 0 && (
        <DynamicFeaturedProducts
          products={bestSellerProducts}
          title="Best Sellers"
          subtitle="Trending perfumes, concentrated oils, and customer favorites"
          badgeText="Store Favorites"
          viewAllHref="/store"
          viewAllText="Browse Best Sellers"
        />
      )}

      {/* 7. Dynamic New Arrivals (Optional section if admin checks 'New Arrival') */}
      {newArrivalProducts.length > 0 && (
        <DynamicFeaturedProducts
          products={newArrivalProducts}
          title="New Arrivals"
          subtitle="Recently formulated impressions and fresh seasonal releases"
          badgeText="Fresh Drops"
          viewAllHref="/products"
          viewAllText="Explore New Releases"
        />
      )}

      {/* 8. Why Choose Us Value Props */}
      <WhyChooseUs />

      {/* 9. Dynamic Customer Testimonials */}
      {testimonials.length > 0 && (
        <DynamicTestimonials testimonials={testimonials} />
      )}

      {/* 10. Minimal Visit Our Shop & Fragrance Guides */}
      <VisitStoreCTA />

      {/* 11. The Fragrance Connoisseur's Guide & SEO Content (Structured, Balanced, & Complete) */}
      <HomepageSEOContent />
    </div>
  );
}
