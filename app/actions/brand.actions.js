"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { deleteMediaAction } from "@/app/actions/media.actions";

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

/**
 * Fetch all brands with optional filtering and product counts
 */
export async function getBrandsAction({
  activeOnly = false,
  featuredOnly = false,
  search = "",
} = {}) {
  try {
    const where = {
      ...(activeOnly && { isActive: true }),
      ...(featuredOnly && { featured: true }),
      ...(search?.trim() && {
        OR: [
          { name: { contains: search.trim(), mode: "insensitive" } },
          { description: { contains: search.trim(), mode: "insensitive" } },
        ],
      }),
    };

    const brands = await prisma.brand.findMany({
      where,
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
      include: {
        _count: {
          select: { products: true },
        },
      },
    });

    return brands;
  } catch (error) {
    console.error("getBrandsAction error:", error);
    return [];
  }
}

/**
 * Fetch a single brand by slug or id with its published products
 */
export async function getBrandAction(identifier) {
  try {
    const brand = await prisma.brand.findFirst({
      where: {
        OR: [{ id: identifier }, { slug: identifier }],
      },
      include: {
        products: {
          where: { status: "PUBLISHED", isActive: true },
          include: {
            images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
            variants: { where: { isActive: true }, orderBy: { price: "asc" } },
            category: { select: { id: true, name: true, slug: true } },
          },
          orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
        },
        _count: {
          select: { products: true },
        },
      },
    });

    return brand;
  } catch (error) {
    console.error("getBrandAction error:", error);
    return null;
  }
}

/**
 * Create a new brand (Admin only)
 */
export async function createBrandAction(data) {
  try {
    await requireAdmin();

    const {
      name,
      slug: customSlug,
      description,
      logo,
      storagePath,
      featured = false,
      isActive = true,
      sortOrder = 0,
      seoTitle,
      seoDescription,
    } = data;

    if (!name?.trim()) {
      return { success: false, error: "Brand name is required." };
    }

    let finalSlug = slugify(customSlug?.trim() || name);
    const existingSlug = await prisma.brand.findUnique({
      where: { slug: finalSlug },
    });
    if (existingSlug) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }

    const brand = await prisma.brand.create({
      data: {
        name: name.trim(),
        slug: finalSlug,
        description: description?.trim() || null,
        logo: logo?.trim() || null,
        storagePath: storagePath?.trim() || null,
        featured: Boolean(featured),
        isActive: Boolean(isActive),
        sortOrder: !isNaN(parseInt(sortOrder, 10)) ? parseInt(sortOrder, 10) : 0,
        seoTitle: seoTitle?.trim() || null,
        seoDescription: seoDescription?.trim() || null,
      },
    });

    revalidatePath("/");
    revalidatePath("/brands");
    revalidatePath(`/brands/${finalSlug}`);
    revalidatePath("/admin/brands");
    revalidatePath("/admin/products");

    return { success: true, brand };
  } catch (error) {
    console.error("createBrandAction error:", error);
    return { success: false, error: error.message || "Failed to create brand." };
  }
}

/**
 * Update an existing brand (Admin only)
 */
export async function updateBrandAction(id, data) {
  try {
    await requireAdmin();

    if (!id) {
      return { success: false, error: "Brand ID is required." };
    }

    const existingBrand = await prisma.brand.findUnique({ where: { id } });
    if (!existingBrand) {
      return { success: false, error: "Brand not found." };
    }

    const {
      name,
      slug: customSlug,
      description,
      logo,
      storagePath,
      featured,
      isActive,
      sortOrder,
      seoTitle,
      seoDescription,
    } = data;

    let finalSlug = existingBrand.slug;
    if (customSlug?.trim() || (name?.trim() && name.trim() !== existingBrand.name)) {
      finalSlug = slugify(customSlug?.trim() || name);
      const conflict = await prisma.brand.findFirst({
        where: { slug: finalSlug, NOT: { id } },
      });
      if (conflict) {
        finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
      }
    }

    // If logo was changed/removed, clean up old storage file
    if (
      existingBrand.storagePath &&
      storagePath !== undefined &&
      storagePath !== existingBrand.storagePath
    ) {
      try {
        await deleteMediaAction("product-images", existingBrand.storagePath);
      } catch (err) {
        console.warn("Could not delete old brand logo:", err);
      }
    }

    const updated = await prisma.brand.update({
      where: { id },
      data: {
        name: name ? name.trim() : existingBrand.name,
        slug: finalSlug,
        description: description !== undefined ? (description?.trim() || null) : existingBrand.description,
        logo: logo !== undefined ? (logo?.trim() || null) : existingBrand.logo,
        storagePath: storagePath !== undefined ? (storagePath?.trim() || null) : existingBrand.storagePath,
        featured: featured !== undefined ? Boolean(featured) : existingBrand.featured,
        isActive: isActive !== undefined ? Boolean(isActive) : existingBrand.isActive,
        sortOrder: sortOrder !== undefined && !isNaN(parseInt(sortOrder, 10)) ? parseInt(sortOrder, 10) : existingBrand.sortOrder,
        seoTitle: seoTitle !== undefined ? (seoTitle?.trim() || null) : existingBrand.seoTitle,
        seoDescription: seoDescription !== undefined ? (seoDescription?.trim() || null) : existingBrand.seoDescription,
      },
    });

    revalidatePath("/");
    revalidatePath("/brands");
    revalidatePath(`/brands/${finalSlug}`);
    if (existingBrand.slug !== finalSlug) {
      revalidatePath(`/brands/${existingBrand.slug}`);
    }
    revalidatePath("/admin/brands");
    revalidatePath("/admin/products");

    return { success: true, brand: updated };
  } catch (error) {
    console.error("updateBrandAction error:", error);
    return { success: false, error: error.message || "Failed to update brand." };
  }
}

/**
 * Delete a brand (Admin only)
 */
export async function deleteBrandAction(id) {
  try {
    await requireAdmin();

    if (!id) {
      return { success: false, error: "Brand ID is required." };
    }

    const brand = await prisma.brand.findUnique({ where: { id } });
    if (!brand) {
      return { success: false, error: "Brand not found." };
    }

    // If brand has logo in storage, delete it
    if (brand.storagePath) {
      try {
        await deleteMediaAction("product-images", brand.storagePath);
      } catch (err) {
        console.warn("Could not delete brand logo file:", err);
      }
    }

    // Set brandId to null for all associated products
    await prisma.product.updateMany({
      where: { brandId: id },
      data: { brandId: null },
    });

    await prisma.brand.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/brands");
    revalidatePath("/admin/brands");
    revalidatePath("/admin/products");

    return { success: true };
  } catch (error) {
    console.error("deleteBrandAction error:", error);
    return { success: false, error: error.message || "Failed to delete brand." };
  }
}
