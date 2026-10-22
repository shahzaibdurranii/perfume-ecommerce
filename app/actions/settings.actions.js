"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { revalidateTag } from "next/cache";

// In-memory cache for store settings (fast 0ms reads)
let cachedSettings = null;
let cacheTime = 0;
const SETTINGS_CACHE_TTL = 30000; // 30 seconds

/**
 * Get store settings (public or admin)
 */
export async function getStoreSettingsAction() {
  const now = Date.now();
  if (cachedSettings && now - cacheTime < SETTINGS_CACHE_TTL) {
    return cachedSettings;
  }

  let settings;
  try {
    settings = await prisma.storeSettings.findFirst();
  } catch (err) {
    console.error("Error reading store settings:", err);
  }

  if (!settings) {
    try {
      settings = await prisma.storeSettings.create({
        data: {
          id: "default",
          storeName: "Premium Perfume Store",
          contactPhone: "+92 332 2510815",
          whatsappNumber: "923322510815",
          email: "info@premiumperfumestore.com",
          address: "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi 74200",
          deliveryFee: 250,
          freeDeliveryThreshold: 5000,
          bankName: "Meezan Bank",
          accountTitle: "Premium Perfume Store",
          accountNumber: "01020304050607",
          iban: "PK00MEZN0000000102030405",
          bankInstructions: "Please transfer the total amount to the account above and upload your payment receipt screenshot.",
        },
      });
    } catch (e) {
      console.error("Error creating default settings:", e);
    }
  }

  if (!settings) {
    return {
      id: "default",
      storeName: "Premium Perfume Store",
      contactPhone: "+92 332 2510815",
      whatsappNumber: "923322510815",
      email: "info@premiumperfumestore.com",
      address: "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi 74200",
      deliveryFee: 250,
      freeDeliveryThreshold: 5000,
      bankName: "Meezan Bank",
      accountTitle: "Premium Perfume Store",
      accountNumber: "01020304050607",
      iban: "PK00MEZN0000000102030405",
      bankInstructions: "Please transfer the total amount to the account above and upload your payment receipt screenshot.",
      announcementEnabled: true,
      announcementText: "Complimentary Express Delivery Across Pakistan on Orders Over PKR 5,000 | Order Direct via WhatsApp",
      announcementLink: null,
      announcementLinkText: null,
      paymentWhatsappNumber: "923322510815",
      refundPolicy: null,
      formspreeEndpoint: "",
      orderNotificationEmail: "info@premiumperfumestore.com",
      orderEmailNotificationEnabled: true,
    };
  }

  const result = {
    ...settings,
    deliveryFee: Number(settings.deliveryFee),
    freeDeliveryThreshold: Number(settings.freeDeliveryThreshold),
    announcementEnabled: settings.announcementEnabled ?? true,
    announcementText: settings.announcementText || "Complimentary Express Delivery Across Pakistan on Orders Over PKR 5,000 | Order Direct via WhatsApp",
    announcementLink: settings.announcementLink || null,
    announcementLinkText: settings.announcementLinkText || null,
    paymentWhatsappNumber: settings.paymentWhatsappNumber || settings.whatsappNumber || "923322510815",
    refundPolicy: settings.refundPolicy ?? null,
    formspreeEndpoint: settings.formspreeEndpoint ?? "",
    orderNotificationEmail: settings.orderNotificationEmail ?? (settings.email || "info@premiumperfumestore.com"),
    orderEmailNotificationEnabled: settings.orderEmailNotificationEnabled ?? true,
  };

  cachedSettings = result;
  cacheTime = now;
  return result;
}


/**
 * Update store settings (Admin only)
 */
export async function updateStoreSettingsAction(data) {
  await requireAdmin();

  const current = await getStoreSettingsAction();

  const updated = await prisma.storeSettings.update({
    where: { id: current.id },
    data: {
      storeName: data.storeName?.trim() || undefined,
      contactPhone: data.contactPhone?.trim() || undefined,
      whatsappNumber: data.whatsappNumber?.trim() || undefined,
      email: data.email?.trim() || undefined,
      address: data.address?.trim() || undefined,
      deliveryFee: data.deliveryFee !== undefined ? Number(data.deliveryFee) : undefined,
      freeDeliveryThreshold:
        data.freeDeliveryThreshold !== undefined ? Number(data.freeDeliveryThreshold) : undefined,
      bankName: data.bankName?.trim() || undefined,
      accountTitle: data.accountTitle?.trim() || undefined,
      accountNumber: data.accountNumber?.trim() || undefined,
      iban: data.iban?.trim() || undefined,
      bankInstructions: data.bankInstructions?.trim() || undefined,
      paymentWhatsappNumber: data.paymentWhatsappNumber !== undefined ? (data.paymentWhatsappNumber?.trim() || null) : undefined,
      announcementEnabled: data.announcementEnabled !== undefined ? Boolean(data.announcementEnabled) : undefined,
      announcementText: data.announcementText !== undefined ? (data.announcementText?.trim() || null) : undefined,
      announcementLink: data.announcementLink !== undefined ? (data.announcementLink?.trim() || null) : undefined,
      announcementLinkText: data.announcementLinkText !== undefined ? (data.announcementLinkText?.trim() || null) : undefined,
      refundPolicy: data.refundPolicy !== undefined ? (data.refundPolicy?.trim() || null) : undefined,
      formspreeEndpoint: data.formspreeEndpoint !== undefined ? (data.formspreeEndpoint?.trim() || "") : undefined,
      orderNotificationEmail: data.orderNotificationEmail !== undefined ? (data.orderNotificationEmail?.trim() || null) : undefined,
      orderEmailNotificationEnabled: data.orderEmailNotificationEnabled !== undefined ? Boolean(data.orderEmailNotificationEnabled) : undefined,
    },
  });

  cachedSettings = null;

  revalidatePath("/", "layout");
  revalidateTag("layout-data", "max");
  revalidatePath("/");
  revalidatePath("/checkout");
  revalidatePath("/refund-policy");
  revalidatePath("/admin/settings");

  return {
    success: true,
    settings: {
      ...updated,
      deliveryFee: Number(updated.deliveryFee),
      freeDeliveryThreshold: Number(updated.freeDeliveryThreshold),
      paymentWhatsappNumber: updated.paymentWhatsappNumber || updated.whatsappNumber || "923322510815",
      announcementLink: updated.announcementLink || null,
      announcementLinkText: updated.announcementLinkText || null,
      refundPolicy: data.refundPolicy !== undefined ? (data.refundPolicy?.trim() || null) : current.refundPolicy,
      formspreeEndpoint: data.formspreeEndpoint !== undefined ? data.formspreeEndpoint.trim() : current.formspreeEndpoint,
      orderNotificationEmail: data.orderNotificationEmail !== undefined ? data.orderNotificationEmail.trim() : current.orderNotificationEmail,
      orderEmailNotificationEnabled: data.orderEmailNotificationEnabled !== undefined ? Boolean(data.orderEmailNotificationEnabled) : current.orderEmailNotificationEnabled,
      updatedAt: updated.updatedAt?.toISOString ? updated.updatedAt.toISOString() : updated.updatedAt,
    },
  };
}

/**
 * Test Formspree email connection from Admin Panel
 */
export async function testFormspreeConnectionAction({ endpoint, recipientEmail }) {
  await requireAdmin();

  if (!endpoint || !endpoint.trim()) {
    return { success: false, error: "Please enter your Formspree Form ID or Endpoint URL first." };
  }

  let url = endpoint.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = `https://formspree.io/f/${url}`;
  }

  try {
    const payload = {
      _subject: "✅ Formspree Email Alert Test — Premium Perfume Store",
      to_email: recipientEmail?.trim() || undefined,
      testStatus: "SUCCESSFUL",
      message: "Congratulations! Your Formspree email notification integration is active and verified. Whenever a customer places an order (Cash on Delivery or Online Bank Transfer), you will automatically receive an instant email alert with full customer details, ordered items, and uploaded payment proof screenshots.",
      sentAt: new Date().toLocaleString("en-PK", { timeZone: "Asia/Karachi" }),
    };

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return { success: false, error: errData.error || `Formspree returned status ${res.status}. Please check your Form ID.` };
    }

    return { success: true, message: "Test alert sent successfully! Check your inbox." };
  } catch (error) {
    return { success: false, error: error.message || "Failed to connect to Formspree." };
  }
}
