"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath, revalidateTag } from "next/cache";
import { deleteMediaAction } from "@/app/actions/media.actions";
import { serialize } from "@/lib/utils";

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
 * Fetch products with filters, sorting, and pagination
 */
export async function getProductsAction({
  categoryId,
  brandId,
  status = "PUBLISHED",
  featured,
  isBestSeller,
  isNewArrival,
  excludeIds = [],
  search,
  page = 1,
  limit = 24,
  sortBy = "createdAt",
  sortOrder = "desc",
  includeUnpublished = false,
} = {}) {
  const where = {
    ...(!includeUnpublished && {
      status: status || "PUBLISHED",
      isActive: true,
    }),
    ...(includeUnpublished && status && { status }),
    ...(categoryId && { categoryId }),
    ...(brandId && { brandId }),
    ...(featured !== undefined && { featured }),
    ...(isBestSeller !== undefined && { isBestSeller }),
    ...(isNewArrival !== undefined && { isNewArrival }),
    ...(Array.isArray(excludeIds) && excludeIds.length > 0 && {
      id: { notIn: excludeIds },
    }),
    ...(search?.trim() && {
      OR: [
        { name: { contains: search.trim(), mode: "insensitive" } },
        { sku: { contains: search.trim(), mode: "insensitive" } },
        { shortDescription: { contains: search.trim(), mode: "insensitive" } },
      ],
    }),
  };

  const orderBy = {};
  if (sortBy === "price_asc") orderBy.basePrice = "asc";
  else if (sortBy === "price_desc") orderBy.basePrice = "desc";
  else if (sortBy === "name_asc") orderBy.name = "asc";
  else if (sortBy === "name_desc") orderBy.name = "desc";
  else orderBy[sortBy] = sortOrder;

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        brand: { select: { id: true, name: true, slug: true, logo: true } },
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
        variants: { where: { isActive: true }, orderBy: { price: "asc" } },
        _count: { select: { reviews: { where: { status: "APPROVED" } } } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    total,
    totalPages: Math.ceil(total / limit),
    page,
  };
}

/**
 * Fetch the published catalog for the storefront search overlay.
 * The response is serialized because Prisma returns Decimal and Date values.
 */
export async function getSearchProductsAction() {
  const products = await prisma.product.findMany({
    where: { status: "PUBLISHED", isActive: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      sku: true,
      shortDescription: true,
      basePrice: true,
      compareAtPrice: true,
      stock: true,
      isNewArrival: true,
      isBestSeller: true,
      unitOfMeasure: true,
      category: { select: { name: true } },
      brand: { select: { name: true } },
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
        take: 2,
      },
      variants: {
        where: { isActive: true },
        orderBy: { price: "asc" },
        select: { id: true, price: true, stock: true },
      },
      reviews: { where: { status: "APPROVED" }, select: { rating: true } },
    },
  });

  return serialize(products);
}

/**
 * Fetch single product by slug or ID with full relations
 */
export async function getProductAction(identifier) {
  const product = await prisma.product.findFirst({
    where: {
      OR: [{ id: identifier }, { slug: identifier }],
    },
    include: {
      category: {
        include: {
          attributes: {
            include: { options: true },
          },
        },
      },
      brand: {
        select: { id: true, name: true, slug: true, logo: true, description: true },
      },
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
      attributeValues: {
        include: { attribute: true },
      },
      options: {
        orderBy: { position: "asc" },
        include: { values: true },
      },
      variants: {
        orderBy: { price: "asc" },
        include: {
          optionValues: {
            include: { optionValue: { include: { option: true } } },
          },
        },
      },
      reviews: {
        where: { status: "APPROVED" },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  return product;
}

/**
 * Create a new product with images, category attributes, and dynamic variants
 */
export async function createProductAction(data) {
  try {
    await requireAdmin();

    const {
      name,
      slug: customSlug,
      sku,
      shortDescription,
      description,
      categoryId,
      brandId,
      status = "PUBLISHED",
      featured = false,
      isBestSeller = false,
      isNewArrival = false,
      basePrice = 0,
      compareAtPrice,
      stock = 0,
      lowStockThreshold = 5,
      weight,
      minimumQuantity = 1,
      quantityIncrement = 1,
      unitOfMeasure = "Piece",
      allowCustomQuantity = true,
      unitsPerPack,
      unitsPerCarton,
      isActive = true,
      seoTitle,
      seoDescription,
      images = [],
      attributeValues = [],
      options = [],
      variants = [],
    } = data;

    if (!name?.trim()) {
      return { success: false, error: "Product name is required." };
    }

    let finalSlug = slugify(customSlug?.trim() || name);
    const existingSlug = await prisma.product.findUnique({
      where: { slug: finalSlug },
    });
    if (existingSlug) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }

    const validStatus = ["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status) ? status : "PUBLISHED";

    const createdProduct = await prisma.$transaction(async (tx) => {
      // Check category existence if provided
      let validCategoryId = null;
      if (categoryId && typeof categoryId === "string" && categoryId.trim()) {
        const catExists = await tx.category.findUnique({
          where: { id: categoryId.trim() },
          select: { id: true },
        });
        if (catExists) {
          validCategoryId = catExists.id;
        }
      }

      // Check brand existence if provided
      let validBrandId = null;
      if (brandId && typeof brandId === "string" && brandId.trim()) {
        const brandExists = await tx.brand.findUnique({
          where: { id: brandId.trim() },
          select: { id: true },
        });
        if (brandExists) {
          validBrandId = brandExists.id;
        }
      }

      // 1. Create base product
      const product = await tx.product.create({
        data: {
          name: name.trim(),
          slug: finalSlug,
          sku: sku?.trim() || null,
          shortDescription: shortDescription?.trim() || null,
          description: description?.trim() || null,
          categoryId: validCategoryId,
          brandId: validBrandId,
          status: validStatus,
          featured: Boolean(featured),
          isBestSeller: Boolean(isBestSeller),
          isNewArrival: Boolean(isNewArrival),
          basePrice: basePrice !== undefined && !isNaN(parseFloat(basePrice)) ? Math.max(0, parseFloat(basePrice)) : 0,
          compareAtPrice: compareAtPrice && !isNaN(parseFloat(compareAtPrice)) ? Math.max(0, parseFloat(compareAtPrice)) : null,
          stock: stock !== undefined && !isNaN(parseInt(stock, 10)) ? Math.max(0, parseInt(stock, 10)) : 0,
          lowStockThreshold: lowStockThreshold !== undefined && !isNaN(parseInt(lowStockThreshold, 10)) ? Math.max(0, parseInt(lowStockThreshold, 10)) : 5,
          weight: weight && !isNaN(parseFloat(weight)) ? parseFloat(weight) : null,
          minimumQuantity: minimumQuantity !== undefined && !isNaN(parseInt(minimumQuantity, 10)) ? Math.max(1, parseInt(minimumQuantity, 10)) : 1,
          quantityIncrement: quantityIncrement !== undefined && !isNaN(parseInt(quantityIncrement, 10)) ? Math.max(1, parseInt(quantityIncrement, 10)) : 1,
          unitOfMeasure: unitOfMeasure && typeof unitOfMeasure === "string" ? unitOfMeasure.trim() : "Piece",
          allowCustomQuantity: allowCustomQuantity !== undefined ? Boolean(allowCustomQuantity) : true,
          unitsPerPack: unitsPerPack && !isNaN(parseInt(unitsPerPack, 10)) ? parseInt(unitsPerPack, 10) : null,
          unitsPerCarton: unitsPerCarton && !isNaN(parseInt(unitsPerCarton, 10)) ? parseInt(unitsPerCarton, 10) : null,
          isActive: Boolean(isActive),
          seoTitle: seoTitle?.trim() || null,
          seoDescription: seoDescription?.trim() || null,
        },
      });

      // 2. Create images
      if (Array.isArray(images) && images.length > 0) {
        const validImages = images.filter((img) => img && img.url && typeof img.url === "string");
        if (validImages.length > 0) {
          const hasExplicitPrimary = validImages.some((img) => Boolean(img.isPrimary));
          await tx.productImage.createMany({
            data: validImages.map((img, idx) => ({
              productId: product.id,
              url: img.url.trim(),
              storagePath: img.storagePath || null,
              altText: img.altText?.trim() || product.name,
              sortOrder: idx,
              isPrimary: hasExplicitPrimary ? Boolean(img.isPrimary) : idx === 0,
            })),
          });
        }
      }

      // 3. Create category attribute values
      if (Array.isArray(attributeValues) && attributeValues.length > 0) {
        for (const attr of attributeValues) {
          if (!attr?.attributeId) continue;
          // Check that attribute exists in db
          const attrExists = await tx.categoryAttribute.findUnique({
            where: { id: attr.attributeId },
            select: { id: true },
          });
          if (!attrExists) continue;

          const textVal = attr.textValue?.trim() || null;
          const numVal =
            attr.numberValue !== undefined && attr.numberValue !== "" && !isNaN(Number(attr.numberValue))
              ? Number(attr.numberValue)
              : null;
          const boolVal =
            attr.booleanValue !== undefined && attr.booleanValue !== null ? Boolean(attr.booleanValue) : null;
          const selVal = Array.isArray(attr.selectedValues) && attr.selectedValues.length > 0
            ? JSON.stringify(attr.selectedValues)
            : typeof attr.selectedValues === "string" && attr.selectedValues.trim() !== ""
            ? attr.selectedValues
            : null;

          // Only insert if at least one value is present
          if (textVal === null && numVal === null && boolVal === null && selVal === null) {
            continue;
          }

          await tx.productAttributeValue.upsert({
            where: {
              productId_attributeId: {
                productId: product.id,
                attributeId: attr.attributeId,
              },
            },
            update: {
              textValue: textVal,
              numberValue: numVal,
              booleanValue: boolVal,
              selectedValues: selVal,
            },
            create: {
              productId: product.id,
              attributeId: attr.attributeId,
              textValue: textVal,
              numberValue: numVal,
              booleanValue: boolVal,
              selectedValues: selVal,
            },
          });
        }
      }

      // 4. Create options and option values
      const optionMap = {};
      const optionValueMap = {};

      if (Array.isArray(options)) {
        for (let pos = 0; pos < options.length; pos++) {
          const opt = options[pos];
          if (!opt?.name?.trim()) continue;

          const createdOpt = await tx.productOption.create({
            data: {
              productId: product.id,
              name: opt.name.trim(),
              position: pos,
            },
          });
          optionMap[opt.name.trim()] = createdOpt;

          const valList = Array.isArray(opt.values) ? opt.values : [];
          for (const valName of valList) {
            const trimmedVal = typeof valName === "string" ? valName.trim() : valName?.name?.trim();
            if (!trimmedVal) continue;

            const createdVal = await tx.productOptionValue.create({
              data: {
                optionId: createdOpt.id,
                name: trimmedVal,
              },
            });
            optionValueMap[`${opt.name.trim()}:${trimmedVal}`] = createdVal;
          }
        }
      }

      // 5. Create variants
      if (Array.isArray(variants)) {
        const variantOptionPairsToCreate = [];

        for (const variant of variants) {
          if (!variant?.title?.trim()) continue;

          const createdVariant = await tx.productVariant.create({
            data: {
              productId: product.id,
              title: variant.title.trim(),
              sku: variant.sku?.trim() || null,
              price: variant.price !== undefined && !isNaN(parseFloat(variant.price)) ? Math.max(0, parseFloat(variant.price)) : (parseFloat(basePrice) || 0),
              compareAtPrice: variant.compareAtPrice && !isNaN(parseFloat(variant.compareAtPrice)) ? Math.max(0, parseFloat(variant.compareAtPrice)) : null,
              stock: variant.stock !== undefined && !isNaN(parseInt(variant.stock, 10)) ? Math.max(0, parseInt(variant.stock, 10)) : 0,
              weight: variant.weight && !isNaN(parseFloat(variant.weight)) ? parseFloat(variant.weight) : null,
              minimumQuantity: variant.minimumQuantity !== undefined && variant.minimumQuantity !== "" && !isNaN(parseInt(variant.minimumQuantity, 10)) ? Math.max(1, parseInt(variant.minimumQuantity, 10)) : null,
              quantityIncrement: variant.quantityIncrement !== undefined && variant.quantityIncrement !== "" && !isNaN(parseInt(variant.quantityIncrement, 10)) ? Math.max(1, parseInt(variant.quantityIncrement, 10)) : null,
              unitOfMeasure: variant.unitOfMeasure?.trim() || null,
              isActive: variant.isActive !== undefined ? Boolean(variant.isActive) : true,
            },
          });

          // Collect option values for batch insertion
          if (Array.isArray(variant.optionValuePairs)) {
            for (const pair of variant.optionValuePairs) {
              const optName = pair.optionName?.trim();
              const valName = pair.valueName?.trim();
              if (!optName || !valName) continue;
              const key = `${optName}:${valName}`;
              const valObj = optionValueMap[key];
              if (valObj) {
                variantOptionPairsToCreate.push({
                  variantId: createdVariant.id,
                  optionValueId: valObj.id,
                });
              }
            }
          }
        }

        // Batch insert all variant option links at once
        if (variantOptionPairsToCreate.length > 0) {
          await tx.variantOptionValue.createMany({
            data: variantOptionPairsToCreate,
            skipDuplicates: true,
          });
        }
      }

      return { id: product.id, slug: finalSlug };
    }, {
      maxWait: 20000,
      timeout: 60000,
    });

    const productCategory = categoryId
      ? await prisma.category.findUnique({
          where: { id: categoryId },
          select: { slug: true },
        })
      : null;
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/product/${finalSlug}`);
    if (productCategory?.slug) {
      revalidatePath(`/categories/${productCategory.slug}`);
    }
    revalidatePath("/admin/products");
    try {
      revalidateTag("products");
      revalidateTag("homepage");
    } catch {}

    return { success: true, productId: createdProduct.id, slug: finalSlug };
  } catch (error) {
    console.error("createProductAction error:", error);
    return { success: false, error: error.message || "Failed to create product." };
  }
}

/**
 * Update an existing product
 */
export async function updateProductAction(id, data) {
  try {
    await requireAdmin();

    if (!id) {
      return { success: false, error: "Product ID is required." };
    }

    const originalProduct = await prisma.product.findUnique({
      where: { id },
      select: { slug: true, categoryId: true },
    });
    if (!originalProduct) {
      return { success: false, error: "Product not found." };
    }

    const {
      name,
      slug: customSlug,
      sku,
      shortDescription,
      description,
      categoryId,
      brandId,
      status,
      featured,
      isBestSeller,
      isNewArrival,
      basePrice,
      compareAtPrice,
      stock,
      lowStockThreshold,
      weight,
      minimumQuantity,
      quantityIncrement,
      unitOfMeasure,
      allowCustomQuantity,
      unitsPerPack,
      unitsPerCarton,
      isActive,
      seoTitle,
      seoDescription,
      images = [],
      attributeValues = [],
      options = [],
      variants = [],
    } = data;

    let finalSlug;
    if (customSlug?.trim() || name?.trim()) {
      finalSlug = slugify(customSlug?.trim() || name);
      const conflict = await prisma.product.findFirst({
        where: { slug: finalSlug, NOT: { id } },
      });
      if (conflict) {
        finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
      }
    }

    await prisma.$transaction(async (tx) => {
      // Validate category if explicitly provided
      let validCategoryId = undefined;
      if (categoryId !== undefined) {
        if (categoryId && typeof categoryId === "string" && categoryId.trim()) {
          const catExists = await tx.category.findUnique({
            where: { id: categoryId.trim() },
            select: { id: true },
          });
          validCategoryId = catExists ? catExists.id : null;
        } else {
          validCategoryId = null;
        }
      }

      // Validate brand if explicitly provided
      let validBrandId = undefined;
      if (brandId !== undefined) {
        if (brandId && typeof brandId === "string" && brandId.trim()) {
          const brandExists = await tx.brand.findUnique({
            where: { id: brandId.trim() },
            select: { id: true },
          });
          validBrandId = brandExists ? brandExists.id : null;
        } else {
          validBrandId = null;
        }
      }

      // 1. Update product base data
      await tx.product.update({
        where: { id },
        data: {
          ...(name && { name: name.trim() }),
          ...(finalSlug && { slug: finalSlug }),
          sku: sku !== undefined ? sku?.trim() || null : undefined,
          shortDescription: shortDescription !== undefined ? shortDescription?.trim() || null : undefined,
          description: description !== undefined ? description?.trim() || null : undefined,
          ...(categoryId !== undefined && { categoryId: validCategoryId }),
          ...(brandId !== undefined && { brandId: validBrandId }),
          status: status !== undefined ? status : undefined,
          featured: featured !== undefined ? Boolean(featured) : undefined,
          isBestSeller: isBestSeller !== undefined ? Boolean(isBestSeller) : undefined,
          isNewArrival: isNewArrival !== undefined ? Boolean(isNewArrival) : undefined,
          basePrice: basePrice !== undefined && !isNaN(parseFloat(basePrice)) ? Math.max(0, parseFloat(basePrice)) : undefined,
          compareAtPrice: compareAtPrice !== undefined ? (compareAtPrice && !isNaN(parseFloat(compareAtPrice)) ? Math.max(0, parseFloat(compareAtPrice)) : null) : undefined,
          stock: stock !== undefined && !isNaN(parseInt(stock, 10)) ? Math.max(0, parseInt(stock, 10)) : undefined,
          lowStockThreshold: lowStockThreshold !== undefined && !isNaN(parseInt(lowStockThreshold, 10)) ? Math.max(0, parseInt(lowStockThreshold, 10)) : undefined,
          weight: weight !== undefined ? (weight && !isNaN(parseFloat(weight)) ? parseFloat(weight) : null) : undefined,
          minimumQuantity: minimumQuantity !== undefined && !isNaN(parseInt(minimumQuantity, 10)) ? Math.max(1, parseInt(minimumQuantity, 10)) : undefined,
          quantityIncrement: quantityIncrement !== undefined && !isNaN(parseInt(quantityIncrement, 10)) ? Math.max(1, parseInt(quantityIncrement, 10)) : undefined,
          unitOfMeasure: unitOfMeasure !== undefined ? (unitOfMeasure && typeof unitOfMeasure === "string" ? unitOfMeasure.trim() : "Piece") : undefined,
          allowCustomQuantity: allowCustomQuantity !== undefined ? Boolean(allowCustomQuantity) : undefined,
          unitsPerPack: unitsPerPack !== undefined ? (unitsPerPack && !isNaN(parseInt(unitsPerPack, 10)) ? parseInt(unitsPerPack, 10) : null) : undefined,
          unitsPerCarton: unitsPerCarton !== undefined ? (unitsPerCarton && !isNaN(parseInt(unitsPerCarton, 10)) ? parseInt(unitsPerCarton, 10) : null) : undefined,
          isActive: isActive !== undefined ? Boolean(isActive) : undefined,
          seoTitle: seoTitle !== undefined ? seoTitle?.trim() || null : undefined,
          seoDescription: seoDescription !== undefined ? seoDescription?.trim() || null : undefined,
        },
      });

      // 2. Update images
      if (Array.isArray(images)) {
        await tx.productImage.deleteMany({ where: { productId: id } });
        const validImages = images.filter((img) => img && img.url && typeof img.url === "string");
        if (validImages.length > 0) {
          const hasExplicitPrimary = validImages.some((img) => Boolean(img.isPrimary));
          await tx.productImage.createMany({
            data: validImages.map((img, idx) => ({
              productId: id,
              url: img.url.trim(),
              storagePath: img.storagePath || null,
              altText: img.altText?.trim() || name || "Product Image",
              sortOrder: idx,
              isPrimary: hasExplicitPrimary ? Boolean(img.isPrimary) : idx === 0,
            })),
          });
        }
      }

      // 3. Update attribute values
      if (Array.isArray(attributeValues)) {
        await tx.productAttributeValue.deleteMany({ where: { productId: id } });
        for (const attr of attributeValues) {
          if (!attr.attributeId) continue;
          const attrExists = await tx.categoryAttribute.findUnique({
            where: { id: attr.attributeId },
            select: { id: true },
          });
          if (!attrExists) continue;

          const textVal = attr.textValue?.trim() || null;
          const numVal =
            attr.numberValue !== undefined && attr.numberValue !== "" && !isNaN(Number(attr.numberValue))
              ? Number(attr.numberValue)
              : null;
          const boolVal =
            attr.booleanValue !== undefined && attr.booleanValue !== null ? Boolean(attr.booleanValue) : null;
          const selVal = Array.isArray(attr.selectedValues) && attr.selectedValues.length > 0
            ? JSON.stringify(attr.selectedValues)
            : typeof attr.selectedValues === "string" && attr.selectedValues.trim() !== ""
            ? attr.selectedValues
            : null;

          if (textVal === null && numVal === null && boolVal === null && selVal === null) {
            continue;
          }

          await tx.productAttributeValue.create({
            data: {
              productId: id,
              attributeId: attr.attributeId,
              textValue: textVal,
              numberValue: numVal,
              booleanValue: boolVal,
              selectedValues: selVal,
            },
          });
        }
      }

      // 4. Update options and variants if provided
      if (Array.isArray(options) && options.length > 0) {
        await tx.productOption.deleteMany({ where: { productId: id } });
        await tx.productVariant.deleteMany({ where: { productId: id } });

        const optionValueMap = {};

        for (let pos = 0; pos < options.length; pos++) {
          const opt = options[pos];
          if (!opt.name?.trim()) continue;

          const createdOpt = await tx.productOption.create({
            data: {
              productId: id,
              name: opt.name.trim(),
              position: pos,
            },
          });

          for (const valName of opt.values || []) {
            const trimmedVal = typeof valName === "string" ? valName.trim() : valName.name?.trim();
            if (!trimmedVal) continue;

            const createdVal = await tx.productOptionValue.create({
              data: {
                optionId: createdOpt.id,
                name: trimmedVal,
              },
            });
            optionValueMap[`${opt.name.trim()}:${trimmedVal}`] = createdVal;
          }
        }

        const variantOptionPairsToCreate = [];

        for (const variant of variants || []) {
          if (!variant.title?.trim()) continue;

          const createdVariant = await tx.productVariant.create({
            data: {
              productId: id,
              title: variant.title.trim(),
              sku: variant.sku?.trim() || null,
              price: variant.price !== undefined && !isNaN(parseFloat(variant.price)) ? Math.max(0, parseFloat(variant.price)) : (parseFloat(basePrice) || 0),
              compareAtPrice: variant.compareAtPrice && !isNaN(parseFloat(variant.compareAtPrice)) ? Math.max(0, parseFloat(variant.compareAtPrice)) : null,
              stock: variant.stock !== undefined && !isNaN(parseInt(variant.stock, 10)) ? Math.max(0, parseInt(variant.stock, 10)) : 0,
              weight: variant.weight && !isNaN(parseFloat(variant.weight)) ? parseFloat(variant.weight) : null,
              minimumQuantity: variant.minimumQuantity !== undefined && variant.minimumQuantity !== "" && !isNaN(parseInt(variant.minimumQuantity, 10)) ? Math.max(1, parseInt(variant.minimumQuantity, 10)) : null,
              quantityIncrement: variant.quantityIncrement !== undefined && variant.quantityIncrement !== "" && !isNaN(parseInt(variant.quantityIncrement, 10)) ? Math.max(1, parseInt(variant.quantityIncrement, 10)) : null,
              unitOfMeasure: variant.unitOfMeasure?.trim() || null,
              isActive: variant.isActive !== undefined ? Boolean(variant.isActive) : true,
            },
          });

          if (Array.isArray(variant.optionValuePairs)) {
            for (const pair of variant.optionValuePairs) {
              const optName = pair.optionName?.trim();
              const valName = pair.valueName?.trim();
              if (!optName || !valName) continue;
              const key = `${optName}:${valName}`;
              const valObj = optionValueMap[key];
              if (valObj) {
                variantOptionPairsToCreate.push({
                  variantId: createdVariant.id,
                  optionValueId: valObj.id,
                });
              }
            }
          }
        }

        if (variantOptionPairsToCreate.length > 0) {
          await tx.variantOptionValue.createMany({
            data: variantOptionPairsToCreate,
            skipDuplicates: true,
          });
        }
      }
    }, {
      maxWait: 20000,
      timeout: 60000,
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/product/${finalSlug || id}`);
    if (originalProduct.slug !== (finalSlug || originalProduct.slug)) {
      revalidatePath(`/product/${originalProduct.slug}`);
    }
    const updatedCategory = categoryId
      ? await prisma.category.findUnique({
          where: { id: categoryId },
          select: { slug: true },
        })
      : originalProduct.categoryId
      ? await prisma.category.findUnique({
          where: { id: originalProduct.categoryId },
          select: { slug: true },
        })
      : null;
    if (updatedCategory?.slug) {
      revalidatePath(`/categories/${updatedCategory.slug}`);
    }
    revalidatePath("/admin/products");
    try {
      revalidateTag("products");
      revalidateTag("homepage");
    } catch {}

    return { success: true, productId: id, slug: finalSlug };
  } catch (error) {
    console.error("updateProductAction error:", error);
    return { success: false, error: error.message || "Failed to update product." };
  }
}

/**
 * Duplicate a product
 */
export async function duplicateProductAction(id) {
  try {
    await requireAdmin();

    const original = await prisma.product.findUnique({
      where: { id },
      include: {
        images: true,
        attributeValues: true,
        options: { include: { values: true } },
        variants: { include: { optionValues: { include: { optionValue: true } } } },
      },
    });

    if (!original) {
      return { success: false, error: "Original product not found." };
    }

    const copyName = `${original.name} (Copy)`;
    const copySlug = `${original.slug}-copy-${Date.now().toString().slice(-4)}`;

    const duplicated = await prisma.$transaction(async (tx) => {
      const product = await tx.product.create({
        data: {
          name: copyName,
          slug: copySlug,
          sku: original.sku ? `${original.sku}-COPY` : null,
          shortDescription: original.shortDescription,
          description: original.description,
          categoryId: original.categoryId,
          status: "DRAFT", // Duplicated products start in DRAFT
          featured: false,
          isBestSeller: false,
          isNewArrival: false,
          basePrice: original.basePrice,
          compareAtPrice: original.compareAtPrice,
          stock: original.stock,
          lowStockThreshold: original.lowStockThreshold,
          weight: original.weight,
          minimumQuantity: original.minimumQuantity,
          quantityIncrement: original.quantityIncrement,
          unitOfMeasure: original.unitOfMeasure || "Piece",
          allowCustomQuantity: original.allowCustomQuantity !== false,
          unitsPerPack: original.unitsPerPack,
          unitsPerCarton: original.unitsPerCarton,
          isActive: false,
          seoTitle: original.seoTitle,
          seoDescription: original.seoDescription,
        },
      });

      // Copy images
      if (original.images.length > 0) {
        await tx.productImage.createMany({
          data: original.images.map((img) => ({
            productId: product.id,
            url: img.url,
            storagePath: img.storagePath,
            altText: img.altText,
            sortOrder: img.sortOrder,
            isPrimary: img.isPrimary,
          })),
        });
      }

      // Copy attributes
      if (original.attributeValues.length > 0) {
        await tx.productAttributeValue.createMany({
          data: original.attributeValues.map((av) => ({
            productId: product.id,
            attributeId: av.attributeId,
            textValue: av.textValue,
            numberValue: av.numberValue,
            booleanValue: av.booleanValue,
            selectedValues: av.selectedValues,
          })),
        });
      }

      return { id: product.id, slug: copySlug };
    });

    revalidatePath("/admin/products");
    try {
      revalidateTag("products");
      revalidateTag("homepage");
    } catch {}
    return { success: true, productId: duplicated.id, slug: duplicated.slug };
  } catch (error) {
    console.error("duplicateProductAction error:", error);
    return { success: false, error: error.message || "Failed to duplicate product." };
  }
}

/**
 * Toggle product active status or archive
 */
export async function toggleProductStatusAction(id, status) {
  try {
    await requireAdmin();

    await prisma.product.update({
      where: { id },
      data: {
        status,
        isActive: status === "PUBLISHED",
      },
    });

    revalidatePath("/products");
    revalidatePath("/admin/products");
    try {
      revalidateTag("products");
      revalidateTag("homepage");
    } catch {}
    return { success: true };
  } catch (error) {
    console.error("toggleProductStatusAction error:", error);
    return { success: false, error: error.message || "Failed to toggle product status." };
  }
}

/**
 * Delete product (archives if has orders, hard deletes otherwise)
 */
export async function deleteProductAction(id) {
  try {
    await requireAdmin();

    const product = await prisma.product.findUnique({
      where: { id },
      select: { slug: true, categoryId: true },
    });
    if (!product) {
      return { success: false, error: "Product not found." };
    }

    // Check if product was used in any order items
    const orderCount = await prisma.orderItem.count({
      where: { productId: id },
    });

    if (orderCount > 0) {
      // Soft delete / archive to preserve historical orders
      await prisma.product.update({
        where: { id },
        data: { status: "ARCHIVED", isActive: false },
      });
      revalidatePath("/");
      revalidatePath("/products");
      revalidatePath(`/product/${product.slug}`);
      revalidatePath("/admin/products");
    try {
      revalidateTag("products");
      revalidateTag("homepage");
    } catch {}
      return { success: true, message: "Product has existing order history, so it was safely archived." };
    }

    // Get associated images to delete from Supabase storage
    const images = await prisma.productImage.findMany({
      where: { productId: id },
      select: { storagePath: true, url: true },
    });

    await prisma.product.delete({
      where: { id },
    });

    // Clean up physical images from Supabase Storage
    for (const img of images) {
      if (img.storagePath || img.url) {
        deleteMediaAction("product-images", img.storagePath || img.url).catch(() => {});
      }
    }

    revalidatePath("/products");
    revalidatePath("/");
    revalidatePath(`/product/${product.slug}`);
    if (product.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: product.categoryId },
        select: { slug: true },
      });
      if (category?.slug) revalidatePath(`/categories/${category.slug}`);
    }
    revalidatePath("/admin/products");
    try {
      revalidateTag("products");
      revalidateTag("homepage");
    } catch {}
    return { success: true };
  } catch (error) {
    console.error("deleteProductAction error:", error);
    return { success: false, error: error.message || "Failed to delete product." };
  }
}
