import { prisma } from "@/lib/prisma";

export const revalidate = 86400;

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.premiumperfumestore.com";
  const now = new Date().toISOString();

  // Static informational and landing pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/fragrance-directory`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/new-arrivals`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/brands`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/perfume-oils-karachi`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/wholesale-perfume-oils-karachi`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/gift-perfumes`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/long-lasting-perfumes`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/store`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/authenticity-guarantee`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/delivery-information`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/best-lattafa-perfume-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best-rasasi-perfume-price-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/long-lasting-perfume-men-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/long-lasting-perfume-women-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/chanel-impression-clone-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/creed-impression-price-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/original-vs-clone-perfume-pakistan`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/best-attar-pakistan`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Preserved static guide blog posts
  const staticBlogPosts = [
    {
      slug: "best-perfumes-for-men-in-pakistan",
      date: "2026-07-15T00:00:00.000Z",
    },
    {
      slug: "best-perfumes-for-women-in-pakistan",
      date: "2026-07-20T00:00:00.000Z",
    },
    {
      slug: "how-to-choose-authentic-perfume-in-karachi",
      date: "2026-08-01T00:00:00.000Z",
    },
    {
      slug: "difference-between-attar-and-perfume",
      date: "2026-07-25T00:00:00.000Z",
    },
    {
      slug: "top-fragrance-notes-and-what-they-mean",
      date: "2026-07-28T00:00:00.000Z",
    },
    {
      slug: "why-bottle-gali-is-famous-for-perfumes",
      date: "2026-08-05T00:00:00.000Z",
    },
    {
      slug: "dior-vs-chanel-perfumes-pakistan",
      date: "2026-08-01T00:00:00.000Z",
    },
    { slug: "creed-vs-tom-ford-comparison", date: "2026-08-01T00:00:00.000Z" },
    {
      slug: "attar-vs-branded-perfume-which-to-buy",
      date: "2026-07-20T00:00:00.000Z",
    },
    {
      slug: "best-long-lasting-perfumes-karachi",
      date: "2026-08-04T00:00:00.000Z",
    },
    { slug: "mens-vs-womens-perfume-notes", date: "2026-08-04T00:00:00.000Z" },
    { slug: "budget-vs-luxury-perfume-oils", date: "2026-08-04T00:00:00.000Z" },
    {
      slug: "best-designer-perfume-alternatives-karachi",
      date: "2026-08-04T00:00:00.000Z",
    },
    { slug: "how-to-apply-perfume-properly", date: "2026-08-04T00:00:00.000Z" },
    {
      slug: "how-to-store-perfume-karachi-climate",
      date: "2026-08-04T00:00:00.000Z",
    },
    { slug: "summer-winter-fragrance-notes", date: "2026-08-04T00:00:00.000Z" },
  ];

  const staticBlogPages = staticBlogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Dynamic entities from Prisma database
  let dynamicCategoryPages = [];
  let dynamicProductPages = [];
  let dynamicBrandPages = [];
  let dynamicBlogPages = [];

  try {
    const [categories, products, brands, blogPosts] = await Promise.all([
      prisma.category.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.product.findMany({
        where: { status: "PUBLISHED", isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.brand.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        select: { slug: true, updatedAt: true, publishedAt: true },
      }),
    ]);

    dynamicCategoryPages = categories.map((cat) => ({
      url: `${baseUrl}/categories/${cat.slug}`,
      lastModified: cat.updatedAt ? new Date(cat.updatedAt).toISOString() : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    dynamicProductPages = products.map((prod) => ({
      url: `${baseUrl}/product/${prod.slug}`,
      lastModified: prod.updatedAt ? new Date(prod.updatedAt).toISOString() : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    dynamicBrandPages = brands.map((brand) => ({
      url: `${baseUrl}/brands/${brand.slug}`,
      lastModified: brand.updatedAt ? new Date(brand.updatedAt).toISOString() : now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    dynamicBlogPages = blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt
        ? new Date(post.updatedAt).toISOString()
        : post.publishedAt
        ? new Date(post.publishedAt).toISOString()
        : now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch (error) {
    console.error("Failed to generate dynamic sitemap entries from Prisma:", error);
  }

  // Deduplicate by URL
  const allPages = [
    ...staticPages,
    ...staticBlogPages,
    ...dynamicCategoryPages,
    ...dynamicBrandPages,
    ...dynamicProductPages,
    ...dynamicBlogPages,
  ];

  const uniquePages = Array.from(
    new Map(allPages.map((item) => [item.url, item])).values()
  );

  return uniquePages;
}
