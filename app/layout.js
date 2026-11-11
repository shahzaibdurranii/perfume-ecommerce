import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import StoreLayoutWrapper from "@/components/StoreLayoutWrapper";
import { CartProvider } from "@/components/CartProvider";
import TopProgressBar from "@/components/TopProgressBar";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";
import { getCategoriesAction } from "@/app/actions/category.actions";
import { getSearchProductsAction } from "@/app/actions/product.actions";
import {
  SITE_CONFIG,
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default:
      "Premium Perfume Store | Authentic Perfumes & Attar in Bottle Gali, Saddar, Karachi",
    template: "%s | Premium Perfume Store Karachi",
  },
  description:
    "Buy authentic perfumes, attar & branded fragrances at Premium Perfume Store in Bottle Gali, Saddar, Karachi. Original perfume oils, custom glass bottles, and packaging. Order via WhatsApp or online with advance payment and nationwide delivery.",
  keywords: [
    "perfume shop Karachi",
    "perfume Bottle Gali",
    "perfume Saddar",
    "attar Karachi",
    "original perfume Karachi",
    "branded perfume Pakistan",
    "perfume oil Pakistan",
    "buy perfume Karachi",
    "men perfume Karachi",
    "women perfume Karachi",
    "unisex perfume Pakistan",
    "Premium Perfume Store",
    "Bottle Gali perfume",
    "authentic fragrance Karachi",
    "wholesale perfume Karachi",
  ],
  authors: [{ name: "Premium Perfume Store" }],
  creator: "Premium Perfume Store",
  publisher: "Premium Perfume Store",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_CONFIG.domain,
    siteName: "Premium Perfume Store",
    title: "Premium Perfume Store | Authentic Perfumes & Attar in Karachi",
    description:
      "Karachi's trusted destination for authentic perfume oils & attar. Located in Bottle Gali, Saddar. Shop branded fragrances, packaging, and custom bottles.",
    images: [
      {
        url: "/images/premium-perfumes.JPG",
        width: 1200,
        height: 630,
        alt: "Premium Perfume Store — Authentic Perfumes in Bottle Gali, Saddar, Karachi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Perfume Store | Authentic Perfumes in Karachi",
    description:
      "Authentic perfume oils, bottles & attar at Bottle Gali, Saddar, Karachi. Order online or visit our store.",
    images: ["/images/premium-perfumes.JPG"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  category: "Shopping",
};

export const revalidate = 86400;

const getCachedStoreSettings = unstable_cache(
  () => getStoreSettingsAction(),
  ["layout-store-settings"],
  { revalidate: 86400, tags: ["layout-data"] }
);
const getCachedCategories = unstable_cache(
  () => getCategoriesAction({ activeOnly: true }),
  ["layout-categories"],
  { revalidate: 86400, tags: ["layout-data"] }
);
const getCachedSearchProducts = unstable_cache(
  () => getSearchProductsAction(),
  ["layout-search-products"],
  { revalidate: 86400, tags: ["products"] }
);

export default async function RootLayout({ children }) {
  const isMaintenanceMode = process.env.MAINTENANCE_MODE?.toLowerCase() === "true";

  let settings = null;
  let categories = [];
  let searchProducts = null;
  if (!isMaintenanceMode) {
    try {
      [settings, categories, searchProducts] = await Promise.all([
        getCachedStoreSettings(),
        getCachedCategories(),
        getCachedSearchProducts().catch(() => null),
      ]);
    } catch {
      // Graceful fallback if database is unreachable
    }
  }

  const organizationSchema = generateOrganizationSchema(settings);
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Structured Data: Organization + LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {/* Structured Data: WebSite with SearchAction */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        {/* Geo meta tags for local SEO */}
        <meta name="geo.region" content="PK-SD" />
        <meta name="geo.placename" content="Karachi, Sindh, Pakistan" />
        <meta name="geo.position" content="24.8550421;67.0090323" />
        <meta name="ICBM" content="24.8550421, 67.0090323" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        <Suspense fallback={null}>
          <TopProgressBar />
        </Suspense>
        <CartProvider>
          <StoreLayoutWrapper
            initialSettings={settings}
            initialCategories={categories}
            initialSearchProducts={searchProducts}
            isMaintenanceMode={isMaintenanceMode}
          >
            {children}
          </StoreLayoutWrapper>
        </CartProvider>
      </body>
    </html>
  );
}
