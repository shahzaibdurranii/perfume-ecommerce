"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { uploadToStorage } from "@/lib/supabase";
import { enforceRateLimit } from "@/lib/rate-limit";
import crypto from "crypto";

/**
 * Public action for customer review image uploads
 */
export async function uploadReviewImageAction(formData) {
  try {
    if (!(await enforceRateLimit("review-image-upload", 10, 60 * 60 * 1000))) {
      return { success: false, error: "Too many image uploads. Please try again later." };
    }

    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return { success: false, error: "No image file provided." };
    }

    const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/jpg"];
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { success: false, error: "Only image files (JPG, PNG, WEBP) are allowed." };
    }

    if (file.size > 5 * 1024 * 1024) {
      return { success: false, error: "Image size must be under 5MB." };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const storagePath = `reviews/${crypto.randomUUID()}.${extension}`;

    // Upload to product-images bucket
    const publicUrl = await uploadToStorage("product-images", storagePath, buffer, file.type);

    return {
      success: true,
      url: publicUrl,
    };
  } catch (error) {
    console.error("Upload review image error:", error);
    return { success: false, error: "Failed to upload review image." };
  }
}

/**
 * Submit a customer product review (starts in PENDING status)
 */
export async function submitReviewAction(data) {
  try {
    const { productId, customerName, rating = 5, title, comment, images = [] } = data;

    if (!productId || !customerName?.trim() || !comment?.trim()) {
      return { success: false, error: "Please fill in all required review fields." };
    }

    let serializedImages = null;
    if (Array.isArray(images) && images.length > 0) {
      serializedImages = JSON.stringify(images);
    } else if (typeof images === "string" && images.trim()) {
      serializedImages = images.trim();
    }

    const review = await prisma.review.create({
      data: {
        productId,
        customerName: customerName.trim(),
        rating: Math.max(1, Math.min(5, Number(rating) || 5)),
        title: title?.trim() || null,
        comment: comment.trim(),
        images: serializedImages,
        status: "PENDING",
      },
      include: {
        product: { select: { name: true, slug: true } },
      },
    });

    // Notify admin
    await prisma.adminNotification.create({
      data: {
        type: "NEW_REVIEW",
        title: `New Review for ${review.product.name}`,
        message: `${customerName.trim()} left a ${review.rating}-star review${
          images?.length ? ` with ${images.length} photo(s)` : ""
        }: "${comment.trim().slice(0, 50)}..."`,
        link: "/admin/reviews",
      },
    });

    return {
      success: true,
      message: "Thank you! Your review has been submitted and will appear once approved.",
    };
  } catch (error) {
    console.error("Submit review error:", error);
    return { success: false, error: "Failed to submit review." };
  }
}

/**
 * Admin: Get reviews with filters
 */
export async function getReviewsAction({ status, page = 1, limit = 20 } = {}) {
  await requireAdmin();

  const where = status ? { status } : {};

  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        product: { select: { id: true, name: true, slug: true } },
      },
    }),
    prisma.review.count({ where }),
  ]);

  return { reviews, total, totalPages: Math.ceil(total / limit), page };
}

/**
 * Admin: Update review status (APPROVED / REJECTED)
 */
export async function updateReviewStatusAction(id, status) {
  await requireAdmin();

  const review = await prisma.review.update({
    where: { id },
    data: { status },
    include: { product: { select: { slug: true } } },
  });

  if (review.product?.slug) {
    revalidatePath(`/product/${review.product.slug}`);
  }
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/store");
  revalidatePath("/admin/reviews");

  return { success: true };
}

/**
 * Admin: Delete review
 */
export async function deleteReviewAction(id) {
  await requireAdmin();

  const review = await prisma.review.delete({
    where: { id },
    include: { product: { select: { slug: true } } },
  });

  if (review.product?.slug) {
    revalidatePath(`/product/${review.product.slug}`);
  }
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/store");
  revalidatePath("/admin/reviews");

  return { success: true };
}
