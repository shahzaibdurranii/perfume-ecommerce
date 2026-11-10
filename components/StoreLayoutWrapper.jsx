"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import CartDrawer from "@/components/CartDrawer";

import ScrollRevealObserver from "@/components/ScrollRevealObserver";

/**
 * Conditionally renders the customer storefront layout chrome (Navbar, Footer, Cart Drawer, WhatsApp button)
 * on public customer routes, while completely hiding them on all /admin pages (dashboard, login, products, etc.)
 * so the admin panel has its own dedicated, unencumbered full-screen workspace.
 */
export default function StoreLayoutWrapper({
  children,
  initialSettings = null,
  initialCategories = [],
  initialSearchProducts = null,
  isMaintenanceMode = false,
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin || isMaintenanceMode) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <ScrollRevealObserver />
      <Navbar
        initialSettings={initialSettings}
        initialCategories={initialCategories}
        initialSearchProducts={initialSearchProducts}
      />
      <main className="min-h-screen">{children}</main>
      <Footer initialSettings={initialSettings} />
      <CartDrawer />
      <StickyWhatsApp initialSettings={initialSettings} />
    </>
  );
}
