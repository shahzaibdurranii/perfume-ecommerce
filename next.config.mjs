import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: path.resolve("."),
  },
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

  // Image optimization: Set unoptimized: true to serve Supabase & static assets directly
  // from their high-speed CDNs without exhausting Vercel Hobby's 1,000 monthly image optimization limit
  images: {
    unoptimized: true,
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
        // Cache static images and assets aggressively
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache font and icon assets
        source: "/:all*(svg|jpg|png|webp|jpeg|ico|woff|woff2)",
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

  // Permanent 301 SEO redirects from legacy mock routes and scanner bot sinkholes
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
      // Edge redirection for common scanner probes to prevent spinning up serverless functions
      {
        source: "/wp-login.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/wp-admin/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/xmlrpc.php",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
