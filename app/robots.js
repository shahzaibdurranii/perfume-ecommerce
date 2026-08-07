export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/checkout", "/api/"],
      },
    ],
    sitemap: "https://www.premiumperfumestore.com/sitemap.xml",
    host: "https://www.premiumperfumestore.com",
  };
}
