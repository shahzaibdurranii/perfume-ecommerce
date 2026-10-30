"use server";

import { uploadToStorage, deleteFromStorage, getStoragePublicUrl, listFromStorage } from "@/lib/supabase";
import { requireAdmin } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { enforceRateLimit } from "@/lib/rate-limit";
import crypto from "crypto";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB

/**
 * Server-side upload to Supabase Storage
 */
export async function uploadMediaAction(formData) {
  await requireAdmin();

  try {
    const file = formData.get("file");
    const bucket = formData.get("bucket") || "product-images";

    if (!file || typeof file === "string") {
      return { success: false, error: "No file provided for upload." };
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return {
        success: false,
        error: `Invalid file type: ${file.type}. Allowed formats: JPG, PNG, WEBP, GIF, AVIF.`,
      };
    }

    if (file.size > MAX_FILE_SIZE) {
      return { success: false, error: "File size exceeds maximum allowed limit of 25MB." };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Generate sanitized file path
    const extension = file.name.split(".").pop() || "jpg";
    const cleanName = file.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 30);
    const storagePath = `${Date.now()}-${cleanName}.${extension}`;

    const publicUrl = await uploadToStorage(bucket, storagePath, buffer, file.type);

    return {
      success: true,
      url: publicUrl,
      storagePath,
      fileName: file.name,
      size: file.size,
    };
  } catch (error) {
    console.error("Upload media action error:", error);
    return { success: false, error: error.message || "Failed to upload file to storage." };
  }
}

/**
 * Delete media from Supabase Storage
 */
export async function deleteMediaAction(bucket, path) {
  await requireAdmin();

  try {
    if (!path) return { success: true };

    // If full URL is provided, extract the object path inside the bucket
    let cleanPath = path;
    let targetBucket = bucket || "product-images";

    if (cleanPath.startsWith("http://") || cleanPath.startsWith("https://")) {
      const knownBuckets = ["product-images", "category-images", "blog-images", "testimonial-images"];
      for (const b of knownBuckets) {
        const marker = `/${b}/`;
        if (cleanPath.includes(marker)) {
          targetBucket = b;
          cleanPath = cleanPath.split(marker)[1]?.split("?")[0];
          break;
        }
      }
      if (cleanPath.startsWith("http://") || cleanPath.startsWith("https://")) {
        cleanPath = cleanPath.split("/").pop()?.split("?")[0];
      }
    }

    if (cleanPath) {
      const references = await getStorageReferenceCount(targetBucket, cleanPath);
      if (references > 0) {
        return {
          success: true,
          deleted: false,
          message: "This file is still used by one or more records and was not deleted.",
        };
      }

      await deleteFromStorage(targetBucket, cleanPath);
    }
    return { success: true, deleted: true };
  } catch (error) {
    console.error("Delete media action error:", error);
    return { success: false, error: error.message };
  }
}

async function getStorageReferenceCount(bucket, storagePath) {
  const publicPath = `/storage/v1/object/public/${bucket}/${storagePath}`;
  const [productImages, brands, heroSlides] = await Promise.all([
    bucket === "product-images"
      ? prisma.productImage.count({
          where: {
            OR: [
              { storagePath },
              { url: { contains: publicPath } },
            ],
          },
        })
      : 0,
    bucket === "product-images"
      ? prisma.brand.count({
          where: {
            OR: [
              { storagePath },
              { logo: { contains: publicPath } },
            ],
          },
        })
      : 0,
    bucket === "product-images"
      ? prisma.heroSlide.count({
          where: {
            OR: [
              { storagePath },
              { image: { contains: publicPath } },
              { mobileImage: { contains: publicPath } },
            ],
          },
        })
      : 0,
  ]);

  return productImages + brands + heroSlides;
}

/**
 * List all media files stored in Supabase Storage buckets
 */
export async function listMediaAction({ bucket = "all", search = "", page = 1, limit = 60 } = {}) {
  await requireAdmin();

  try {
    const KNOWN_BUCKETS = ["product-images", "category-images", "blog-images", "testimonial-images"];
    const targetBuckets = bucket && bucket !== "all" ? [bucket] : KNOWN_BUCKETS;

    // Fetch files directly from Supabase Storage buckets
    const storagePromises = targetBuckets.map(async (bName) => {
      try {
        const rootItems = await listFromStorage(bName, "", { limit: 150 });
        const bucketFiles = [];

        for (const item of rootItems || []) {
          if (!item || !item.name || item.name.startsWith(".")) continue;

          const isFolder = !item.id || !item.metadata;
          if (isFolder) {
            // Read subfolder contents (e.g. reviews/...)
            try {
              const subItems = await listFromStorage(bName, item.name, { limit: 100 });
              for (const sub of subItems || []) {
                if (!sub || !sub.name || sub.name.startsWith(".")) continue;
                bucketFiles.push({
                  id: `${bName}/${item.name}/${sub.name}`,
                  name: sub.name,
                  bucket: bName,
                  url: getStoragePublicUrl(bName, `${item.name}/${sub.name}`),
                  storagePath: `${item.name}/${sub.name}`,
                  size: sub.metadata?.size || 0,
                  mimetype: sub.metadata?.mimetype || "image/jpeg",
                  createdAt: sub.created_at || sub.updated_at || new Date().toISOString(),
                  source: "storage",
                });
              }
            } catch (err) {
              console.warn(`Error reading subfolder ${bName}/${item.name}:`, err);
            }
          } else {
            // Root-level file
            bucketFiles.push({
              id: `${bName}/${item.name}`,
              name: item.name,
              bucket: bName,
              url: getStoragePublicUrl(bName, item.name),
              storagePath: item.name,
              size: item.metadata?.size || 0,
              mimetype: item.metadata?.mimetype || "image/jpeg",
              createdAt: item.created_at || item.updated_at || new Date().toISOString(),
              source: "storage",
            });
          }
        }

        // Only include actual image assets (must have image extension or valid image mimetype)
        const imageExtensions = /\.(jpe?g|png|webp|gif|avif|svg)$/i;
        return bucketFiles.filter(
          (f) =>
            imageExtensions.test(f.name) ||
            (f.mimetype && f.mimetype.startsWith("image/") && f.size > 0)
        );
      } catch (err) {
        console.warn(`Error querying storage bucket ${bName}:`, err);
        return [];
      }
    });

    const storageResults = await Promise.all(storagePromises);
    const allMedia = storageResults.flat();

    // Apply search filter if provided
    let filtered = allMedia;
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter(
        (m) =>
          (m.name && m.name.toLowerCase().includes(q)) ||
          (m.bucket && m.bucket.toLowerCase().includes(q)) ||
          (m.storagePath && m.storagePath.toLowerCase().includes(q))
      );
    }

    // Sort by createdAt descending (newest first)
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Pagination
    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return {
      success: true,
      media: paginated,
      total,
      page,
      totalPages: Math.ceil(total / limit) || 1,
      buckets: [
        { id: "all", label: "All Media" },
        { id: "product-images", label: "Products" },
        { id: "category-images", label: "Categories" },
        { id: "blog-images", label: "Blog" },
        { id: "testimonial-images", label: "Testimonials" },
      ],
    };
  } catch (err) {
    console.error("List media action error:", err);
    return { success: false, error: err.message || "Failed to list media items.", media: [] };
  }
}

/**
 * Public customer-facing upload for online transfer payment proof receipts
 * (No admin session required, strictly validated for images only)
 */
export async function uploadPaymentProofAction(formData) {
  try {
    if (!(await enforceRateLimit("payment-proof-upload", 5, 60 * 60 * 1000))) {
      return { success: false, error: "Too many upload attempts. Please try again later." };
    }

    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return { success: false, error: "Please select an image file to upload." };
    }

    const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!allowedMimeTypes.includes(file.type.toLowerCase())) {
      return {
        success: false,
        error: "Invalid file format. Please upload a screenshot or image in JPG, PNG, or WEBP format.",
      };
    }

    const maxProofSize = 8 * 1024 * 1024;
    if (file.size > maxProofSize) {
      return {
        success: false,
        error: "The selected screenshot is too large. Please upload an image under 8MB.",
      };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const storagePath = `payment-proofs/proof-${crypto.randomUUID()}.${extension}`;

    const publicUrl = await uploadToStorage("product-images", storagePath, buffer, file.type);

    return {
      success: true,
      url: publicUrl,
      storagePath,
      fileName: file.name,
      size: file.size,
    };
  } catch (error) {
    console.error("uploadPaymentProofAction error:", error);
    return {
      success: false,
      error: error.message || "Failed to upload payment proof. Please try again or share via WhatsApp.",
    };
  }
}
