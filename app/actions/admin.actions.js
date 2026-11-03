"use server";

import {
  verifyAdminCredentials,
  createAdminSession,
  destroyAdminSession,
  verifyAdminSession,
  requireAdmin,
} from "@/lib/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { revalidateTag } from "next/cache";

/**
 * Handle admin login with predefined credentials
 */
export async function loginAdminAction(formData) {
  try {
    const email = formData.get("email")?.toString()?.trim();
    const password = formData.get("password")?.toString();

    if (!email || !password) {
      return { success: false, error: "Email and password are required." };
    }

    const isValid = verifyAdminCredentials(email, password);

    if (!isValid) {
      return { success: false, error: "Invalid admin email or password." };
    }

    await createAdminSession(email);
    return { success: true };
  } catch (error) {
    console.error("Login action error:", error);
    return { success: false, error: "An unexpected error occurred. Please try again." };
  }
}

/**
 * Handle admin logout
 */
export async function logoutAdminAction() {
  await destroyAdminSession();
  return { success: true };
}

/**
 * Get current session state
 */
export async function getAdminSessionAction() {
  const session = await verifyAdminSession();
  return session;
}

/**
 * Get admin notifications and counts
 */
export async function getAdminNotificationsAction() {
  await requireAdmin();

  const [notifications, unreadCount, pendingOrdersCount, awaitingPaymentCount, pendingReviewsCount] =
    await Promise.all([
      prisma.adminNotification.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
      prisma.adminNotification.count({
        where: { isRead: false },
      }),
      prisma.order.count({
        where: { orderStatus: "PENDING" },
      }),
      prisma.order.count({
        where: { paymentStatus: "AWAITING_VERIFICATION" },
      }),
      prisma.review.count({
        where: { status: "PENDING" },
      }),
    ]);

  return {
    notifications,
    unreadCount,
    badges: {
      pendingOrders: pendingOrdersCount,
      awaitingPayment: awaitingPaymentCount,
      pendingReviews: pendingReviewsCount,
    },
  };
}

/**
 * Mark notification as read
 */
export async function markNotificationReadAction(notificationId) {
  await requireAdmin();

  await prisma.adminNotification.update({
    where: { id: notificationId },
    data: { isRead: true },
  });

  revalidatePath("/admin");
  return { success: true };
}

/**
 * Mark all notifications as read
 */
export async function markAllNotificationsReadAction() {
  await requireAdmin();

  await prisma.adminNotification.updateMany({
    where: { isRead: false },
    data: { isRead: true },
  });

  revalidatePath("/admin");
  return { success: true };
}

/**
 * Explicitly refresh all cached public storefront routes.
 */
export async function clearStorefrontCacheAction() {
  await requireAdmin();
  revalidatePath("/", "layout");
  revalidateTag("layout-data", "max");
  try {
    revalidateTag("products");
    revalidateTag("homepage");
    revalidateTag("categories");
    revalidateTag("brands");
  } catch {}
  return { success: true };
}
