import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import { SITE_CONFIG, generateOrganizationSchema, generateWebSiteSchema } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
});

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Premium Perfume Store | Authentic Perfumes & Attar in Bottle Gali, Saddar, Karachi",
    template: "%s | Premium Perfume Store Karachi",
  },
  description:
    "Buy authentic perfumes, attar & branded fragrances at Premium Perfume Store in Bottle Gali, Saddar, Karachi. 325+ original perfume oils from top designers — Dior, Versace, Chanel & more. Order via WhatsApp or visit our shop.",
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
      "Karachi's trusted destination for 325+ authentic perfume oils & attar. Located in Bottle Gali, Saddar. Shop branded fragrances from Dior, Versace, Chanel & more.",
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
      "325+ authentic perfume oils & attar at Bottle Gali, Saddar, Karachi. Order via WhatsApp or visit our store.",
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

export default function RootLayout({ children }) {
  const organizationSchema = generateOrganizationSchema();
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
        className={`${inter.variable} ${cormorant.variable} font-sans antialiased`}
      >
        <Navbar />
        <main className="min-h-screen pt-[72px] md:pt-[76px]">{children}</main>
        <Footer />
        <StickyWhatsApp />
      </body>
    </html>
  );
}