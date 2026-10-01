"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { deleteMediaAction } from "@/app/actions/media.actions";

/**
 * Fetch hero carousel slides (Public & Admin)
 */
export async function getHeroSlidesAction({ activeOnly = true } = {}) {
  try {
    const where = activeOnly ? { isActive: true } : {};
    const slides = await prisma.heroSlide.findMany({
      where,
      orderBy: { sortOrder: "asc" },
    });
    return slides;
  } catch (error) {
    console.error("getHeroSlidesAction error:", error);
    return [];
  }
}

/**
 * Create a new hero slide (Admin only)
 */
export async function createHeroSlideAction(data) {
  try {
    await requireAdmin();

    const {
      title,
      image,
      mobileImage,
      storagePath,
      ctaLink = "/products",
      isActive = true,
      sortOrder = 0,
    } = data;

    if (!image?.trim()) {
      return { success: false, error: "Banner image is required." };
    }

    const slideTitle = title?.trim() || "Hero Banner";

    const slide = await prisma.heroSlide.create({
      data: {
        title: slideTitle,
        subtitle: data.subtitle?.trim() || null,
        description: data.description?.trim() || null,
        badgeText: data.badgeText?.trim() || null,
        image: image.trim(),
        mobileImage: mobileImage?.trim() || null,
        storagePath: storagePath?.trim() || null,
        ctaText: data.ctaText?.trim() || null,
        ctaLink: ctaLink ? ctaLink.trim() : "",
        secondaryCtaText: null,
        secondaryCtaLink: null,
        isActive: Boolean(isActive),
        sortOrder: !isNaN(parseInt(sortOrder, 10)) ? parseInt(sortOrder, 10) : 0,
      },
    });

    revalidatePath("/");
    revalidatePath("/admin/hero");

    return { success: true, slide };
  } catch (error) {
    console.error("createHeroSlideAction error:", error);
    return { success: false, error: error.message || "Failed to create hero slide." };
  }
}

/**
 * Update an existing hero slide (Admin only)
 */
export async function updateHeroSlideAction(id, data) {
  try {
    await requireAdmin();

    if (!id) {
      return { success: false, error: "Slide ID is required." };
    }

    const existing = await prisma.heroSlide.findUnique({ where: { id } });
    if (!existing) {
      return { success: false, error: "Slide not found." };
    }

    const {
      title,
      subtitle,
      description,
      badgeText,
      image,
      mobileImage,
      storagePath,
      ctaText,
      ctaLink,
      secondaryCtaText,
      secondaryCtaLink,
      isActive,
      sortOrder,
    } = data;

    // If image replaced, clean up old storage file
    if (
      existing.storagePath &&
      storagePath !== undefined &&
      storagePath !== existing.storagePath
    ) {
      try {
        await deleteMediaAction("product-images", existing.storagePath);
      } catch (err) {
        console.warn("Could not delete old slide image:", err);
      }
    }

    const updated = await prisma.heroSlide.update({
      where: { id },
      data: {
        title: title ? title.trim() : existing.title,
        subtitle: subtitle !== undefined ? (subtitle?.trim() || null) : existing.subtitle,
        description: description !== undefined ? (description?.trim() || null) : existing.description,
        badgeText: badgeText !== undefined ? (badgeText?.trim() || null) : existing.badgeText,
        image: image ? image.trim() : existing.image,
        mobileImage: mobileImage !== undefined ? (mobileImage?.trim() || null) : existing.mobileImage,
        storagePath: storagePath !== undefined ? (storagePath?.trim() || null) : existing.storagePath,
        ctaText: ctaText !== undefined ? (ctaText?.trim() || null) : existing.ctaText,
        ctaLink: ctaLink !== undefined ? (ctaLink ? ctaLink.trim() : "") : existing.ctaLink,
        secondaryCtaText: null,
        secondaryCtaLink: secondaryCtaLink !== undefined ? (secondaryCtaLink?.trim() || null) : existing.secondaryCtaLink,
        isActive: isActive !== undefined ? Boolean(isActive) : existing.isActive,
        sortOrder: sortOrder !== undefined && !isNaN(parseInt(sortOrder, 10)) ? parseInt(sortOrder, 10) : existing.sortOrder,
      },
    });

    revalidatePath("/");
    revalidatePath("/admin/hero");

    return { success: true, slide: updated };
  } catch (error) {
    console.error("updateHeroSlideAction error:", error);
    return { success: false, error: error.message || "Failed to update hero slide." };
  }
}

/**
 * Delete a hero slide (Admin only)
 */
export async function deleteHeroSlideAction(id) {
  try {
    await requireAdmin();

    if (!id) {
      return { success: false, error: "Slide ID is required." };
    }

    const existing = await prisma.heroSlide.findUnique({ where: { id } });
    if (!existing) {
      return { success: false, error: "Slide not found." };
    }

    if (existing.storagePath) {
      try {
        await deleteMediaAction("product-images", existing.storagePath);
      } catch (err) {
        console.warn("Could not delete slide image file:", err);
      }
    }

    await prisma.heroSlide.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/admin/hero");

    return { success: true };
  } catch (error) {
    console.error("deleteHeroSlideAction error:", error);
    return { success: false, error: error.message || "Failed to delete hero slide." };
  }
}

/**
 * Populate starter slides into the database (Admin only)
 */
export async function seedDefaultHeroSlidesAction() {
  try {
    await requireAdmin();

    const starterSlides = [
      {
        title: "300+ Premium Perfume Oils Available",
        image: "/images/hero1.jpg",
        ctaLink: "/products",
        isActive: true,
        sortOrder: 0,
      },
      {
        title: "Everything for Perfume Businesses",
        image: "/images/hero2.jpg",
        ctaLink: "/products",
        isActive: true,
        sortOrder: 1,
      },
    ];

    for (const slide of starterSlides) {
      await prisma.heroSlide.create({ data: slide });
    }

    revalidatePath("/");
    revalidatePath("/admin/hero");

    return { success: true };
  } catch (error) {
    console.error("seedDefaultHeroSlidesAction error:", error);
    return { success: false, error: error.message || "Failed to populate starter slides." };
  }
}

