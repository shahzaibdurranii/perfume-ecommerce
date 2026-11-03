export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.premiumperfumestore.com";

  return {
    rules: [
      {
        // Allowed search engines and preview bots for social platforms
        userAgent: [
          "Googlebot",
          "bingbot",
          "DuckDuckBot",
          "Baiduspider",
          "YandexBot",
          "Slurp",
          "facebookexternalhit",
          "Facebot",
          "Twitterbot",
          "WhatsApp",
          "Applebot",
          "Pinterestbot",
        ],
        allow: "/",
        disallow: [
          "/admin/",
          "/checkout",
          "/cart",
          "/order-confirmation/",
          "/*?*", // Prevent search engines from crawling infinite dynamic filter & query parameter variations
        ],
        crawlDelay: 2,
      },
      {
        // Block aggressive AI crawlers, commercial scrapers, and SEO backlink bots that drain serverless quotas
        userAgent: [
          "Bytespider",
          "Amazonbot",
          "ClaudeBot",
          "anthropic-ai",
          "Claude-Web",
          "GPTBot",
          "ChatGPT-User",
          "CCBot",
          "PerplexityBot",
          "PetalBot",
          "SemrushBot",
          "AhrefsBot",
          "DotBot",
          "MJ12bot",
          "DataForSeoBot",
          "BLEXBot",
          "SEOkicks",
          "Seekport",
          "ZoominfoBot",
          "TurnitinBot",
          "magpie-crawler",
        ],
        disallow: "/",
      },
      {
        // Default rules for any other crawler
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/checkout",
          "/cart",
          "/order-confirmation/",
          "/*?*",
        ],
        crawlDelay: 5,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
