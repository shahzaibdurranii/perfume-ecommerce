/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance: Enable compression
  compress: true,

  // Server Actions Body Size Limit (Default is only 1MB in Next.js)
  experimental: {
    workerThreads: false,
    cpus: 2,
    serverActions: {
      bodySizeLimit: "25mb",
    },
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ongeqvppdbxrdysqlvaf.supabase.co",
        pathname: "/**",
      },
    ],
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000, // 30 days
  },

  // Security and performance headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
      {
        // Cache static assets aggressively
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // Trailing slash configuration for clean URLs
  trailingSlash: false,

  // Permanent 301 SEO redirects from legacy mock routes to dynamic catalog
  async redirects() {
    return [
      {
        source: "/mens",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/womens",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/unisex",
        destination: "/products",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
