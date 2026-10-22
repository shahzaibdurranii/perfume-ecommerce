export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.premiumperfumestore.com";
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "bingbot",
          "facebookexternalhit",
          "Facebot",
          "Twitterbot",
          "WhatsApp",
        ],
        allow: "/",
        disallow: ["/admin/", "/checkout", "/cart", "/order-confirmation/"],
      },
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
