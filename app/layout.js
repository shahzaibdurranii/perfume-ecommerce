import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShopProvider } from "@/context/ShopContext"; // 1. Import the provider
import StickyWhatsApp from "@/components/StickyWhatsApp"; // <-- 1. IMPORT IT

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
});

export const metadata = {
  title: "Premium Perfume Store",
  description: "Luxury perfumes for men, women, and unisex collections.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${cormorant.variable} font-sans antialiased bg-white text-gray-900`}
      >
        {/* 2. Wrap everything with the provider */}
        <ShopProvider>
          {/* Navbar must be INSIDE the provider to access the cart */}
          <Navbar /> 
          {/* Add padding-top to avoid overlap with fixed navbar */}
          <main className="min-h-screen pt-20 md:pt-24">{children}</main> 
          <Footer />
          <StickyWhatsApp /> {/* <-- 2. ADD IT HERE */}
        </ShopProvider>
      </body>
    </html>
  );
}