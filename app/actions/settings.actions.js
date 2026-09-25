"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";

/**
 * Get store settings (public or admin)
 */
export async function getStoreSettingsAction() {
  try {
    await prisma.$executeRawUnsafe('ALTER TABLE "StoreSettings" ADD COLUMN IF NOT EXISTS "refundPolicy" TEXT;');
  } catch {
    // safe fallback if already exists or permission restricted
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
          bankInstructions: "Please transfer the total amount to the account above and send the payment screenshot with your Order Number to our WhatsApp.",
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
      bankInstructions: "Please transfer the total amount to the account above and send the payment screenshot with your Order Number to our WhatsApp.",
      announcementEnabled: true,
      announcementText: "Complimentary Express Delivery Across Pakistan on Orders Over PKR 5,000 | Order Direct via WhatsApp",
      announcementLink: null,
      announcementLinkText: null,
      paymentWhatsappNumber: "923322510815",
      refundPolicy: null,
    };
  }

  let refundPolicyValue = settings.refundPolicy ?? null;
  if (refundPolicyValue === undefined || refundPolicyValue === null) {
    try {
      const rawRes = await prisma.$queryRawUnsafe('SELECT "refundPolicy" FROM "StoreSettings" WHERE id = $1 LIMIT 1', settings.id);
      if (rawRes && rawRes[0] && rawRes[0].refundPolicy) {
        refundPolicyValue = rawRes[0].refundPolicy;
      }
    } catch {
      // safe fallback
    }
  }

  return {
    ...settings,
    deliveryFee: Number(settings.deliveryFee),
    freeDeliveryThreshold: Number(settings.freeDeliveryThreshold),
    announcementEnabled: settings.announcementEnabled ?? true,
    announcementText: settings.announcementText || "Complimentary Express Delivery Across Pakistan on Orders Over PKR 5,000 | Order Direct via WhatsApp",
    announcementLink: settings.announcementLink || null,
    announcementLinkText: settings.announcementLinkText || null,
    paymentWhatsappNumber: settings.paymentWhatsappNumber || settings.whatsappNumber || "923322510815",
    refundPolicy: refundPolicyValue || null,
  };
}

/**
 * Update store settings (Admin only)
 */
export async function updateStoreSettingsAction(data) {
  await requireAdmin();

  const current = await getStoreSettingsAction();

  // If refundPolicy is being updated, ensure column exists and update directly
  if (data.refundPolicy !== undefined) {
    try {
      await prisma.$executeRawUnsafe('ALTER TABLE "StoreSettings" ADD COLUMN IF NOT EXISTS "refundPolicy" TEXT;');
      await prisma.$executeRawUnsafe(
        'UPDATE "StoreSettings" SET "refundPolicy" = $1 WHERE id = $2',
        data.refundPolicy ? data.refundPolicy.trim() : null,
        current.id
      );
    } catch (err) {
      console.error("Error setting refundPolicy via raw SQL:", err);
    }
  }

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
    },
  });

  revalidatePath("/", "layout");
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
      refundPolicy: updated.refundPolicy || null,
      updatedAt: updated.updatedAt?.toISOString ? updated.updatedAt.toISOString() : updated.updatedAt,
    },
  };
}
