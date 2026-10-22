"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { revalidateTag } from "next/cache";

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
 * Fetch all categories (hierarchical or flat)
 */
export async function getCategoriesAction({ activeOnly = false } = {}) {
  const where = activeOnly ? { isActive: true } : {};

  const categories = await prisma.category.findMany({
    where,
    orderBy: { sortOrder: "asc" },
    include: {
      parent: {
        select: { id: true, name: true, slug: true },
      },
      children: {
        where: activeOnly ? { isActive: true } : {},
        orderBy: { sortOrder: "asc" },
      },
      attributes: {
        orderBy: { sortOrder: "asc" },
        include: {
          options: true,
        },
      },
      _count: {
        select: { products: true },
      },
    },
  });

  return categories;
}

/**
 * Fetch a single category by slug or id
 */
export async function getCategoryAction(identifier) {
  const category = await prisma.category.findFirst({
    where: {
      OR: [{ id: identifier }, { slug: identifier }],
    },
    include: {
      parent: true,
      children: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      },
      attributes: {
        orderBy: { sortOrder: "asc" },
        include: { options: true },
      },
      _count: {
        select: { products: true },
      },
    },
  });

  return category;
}

/**
 * Create a new category with dynamic attributes
 */
export async function createCategoryAction(data) {
  await requireAdmin();

  const {
    name,
    slug: customSlug,
    description,
    image,
    parentId,
    isActive = true,
    featured = false,
    sortOrder = 0,
    seoTitle,
    seoDescription,
    attributes = [],
  } = data;

  if (!name?.trim()) {
    return { success: false, error: "Category name is required." };
  }

  let finalSlug = slugify(customSlug?.trim() || name);

  // Check slug uniqueness
  const existing = await prisma.category.findUnique({
    where: { slug: finalSlug },
  });
  if (existing) {
    finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
  }

  const category = await prisma.category.create({
    data: {
      name: name.trim(),
      slug: finalSlug,
      description: description?.trim() || null,
      image: image || null,
      parentId: parentId || null,
      isActive: Boolean(isActive),
      featured: Boolean(featured),
      sortOrder: Number(sortOrder) || 0,
      seoTitle: seoTitle?.trim() || null,
      seoDescription: seoDescription?.trim() || null,
      attributes: {
        create: attributes.map((attr, idx) => ({
          name: attr.name.trim(),
          type: attr.type || "TEXT",
          isRequired: Boolean(attr.isRequired),
          sortOrder: idx,
          options: {
            create: (attr.options || [])
              .filter((opt) => (typeof opt === "string" ? opt.trim() : opt.value?.trim()))
              .map((opt) => ({
                value: typeof opt === "string" ? opt.trim() : opt.value.trim(),
              })),
          },
        })),
      },
    },
    include: {
      attributes: {
        include: { options: true },
      },
    },
  });

  revalidatePath("/");
  revalidateTag("layout-data", "max");
  revalidatePath("/products");
  revalidatePath("/categories/[slug]", "page");
  revalidatePath("/admin/categories");

  return { success: true, category };
}

/**
 * Update an existing category and its attributes
 */
export async function updateCategoryAction(id, data) {
  await requireAdmin();

  const {
    name,
    slug: customSlug,
    description,
    image,
    parentId,
    isActive,
    featured,
    sortOrder,
    seoTitle,
    seoDescription,
    attributes = [],
  } = data;

  if (!id) {
    return { success: false, error: "Category ID is required." };
  }

  let finalSlug;
  if (customSlug?.trim() || name?.trim()) {
    finalSlug = slugify(customSlug?.trim() || name);
    // Check uniqueness excluding self
    const conflict = await prisma.category.findFirst({
      where: { slug: finalSlug, NOT: { id } },
    });
    if (conflict) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }
  }

  // Delete existing attributes and recreate them to ensure synchronization
  await prisma.$transaction(async (tx) => {
    // Update base category
    await tx.category.update({
      where: { id },
      data: {
        ...(name && { name: name.trim() }),
        ...(finalSlug && { slug: finalSlug }),
        description: description !== undefined ? description?.trim() || null : undefined,
        image: image !== undefined ? image || null : undefined,
        parentId: parentId !== undefined ? parentId || null : undefined,
        isActive: isActive !== undefined ? Boolean(isActive) : undefined,
        featured: featured !== undefined ? Boolean(featured) : undefined,
        sortOrder: sortOrder !== undefined ? Number(sortOrder) : undefined,
        seoTitle: seoTitle !== undefined ? seoTitle?.trim() || null : undefined,
        seoDescription: seoDescription !== undefined ? seoDescription?.trim() || null : undefined,
      },
    });

    if (Array.isArray(attributes)) {
      const incomingIds = attributes.filter((a) => a.id).map((a) => a.id);

      // Only delete attributes that were actually removed by the user
      if (incomingIds.length > 0) {
        await tx.categoryAttribute.deleteMany({
          where: {
            categoryId: id,
            id: { notIn: incomingIds },
          },
        });
      } else {
        await tx.categoryAttribute.deleteMany({
          where: { categoryId: id },
        });
      }

      // Update existing attributes or insert new ones
      for (let idx = 0; idx < attributes.length; idx++) {
        const attr = attributes[idx];
        if (!attr.name?.trim()) continue;

        const optionsToCreate = (attr.options || [])
          .filter((opt) => (typeof opt === "string" ? opt.trim() : opt.value?.trim()))
          .map((opt) => ({
            value: typeof opt === "string" ? opt.trim() : opt.value.trim(),
          }));

        if (attr.id) {
          // Update existing attribute (preserves relations with ProductAttributeValue!)
          await tx.categoryAttribute.update({
            where: { id: attr.id },
            data: {
              name: attr.name.trim(),
              type: attr.type || "TEXT",
              isRequired: Boolean(attr.isRequired),
              sortOrder: idx,
            },
          });

          // Sync options
          await tx.categoryAttributeOption.deleteMany({
            where: { attributeId: attr.id },
          });

          if (optionsToCreate.length > 0) {
            await tx.categoryAttributeOption.createMany({
              data: optionsToCreate.map((opt) => ({
                attributeId: attr.id,
                value: opt.value,
              })),
            });
          }
        } else {
          // Create new attribute
          await tx.categoryAttribute.create({
            data: {
              categoryId: id,
              name: attr.name.trim(),
              type: attr.type || "TEXT",
              isRequired: Boolean(attr.isRequired),
              sortOrder: idx,
              options: {
                create: optionsToCreate,
              },
            },
          });
        }
      }
    }
  });

  revalidatePath("/");
  revalidateTag("layout-data", "max");
  revalidatePath("/products");
  revalidatePath(`/categories/${finalSlug || id}`);
  revalidatePath("/admin/categories");

  return { success: true };
}

/**
 * Delete a category
 */
export async function deleteCategoryAction(id) {
  await requireAdmin();

  const category = await prisma.category.findUnique({
    where: { id },
    select: { slug: true },
  });
  if (!category) {
    return { success: false, error: "Category not found." };
  }

  // Detach child categories before deleting
  await prisma.category.updateMany({
    where: { parentId: id },
    data: { parentId: null },
  });

  // Detach products from category before deleting
  await prisma.product.updateMany({
    where: { categoryId: id },
    data: { categoryId: null },
  });

  await prisma.category.delete({
    where: { id },
  });

  revalidatePath("/");
  revalidateTag("layout-data", "max");
  revalidatePath("/products");
  revalidatePath(`/categories/${category.slug}`);
  revalidatePath("/categories/[slug]", "page");
  revalidatePath("/admin/categories");

  return { success: true };
}
