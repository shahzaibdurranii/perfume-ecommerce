"use server";

import prisma from "@/lib/prisma";

/**
 * Server-side cart validation
 * Validates stock, MOQ, and recalculates real prices from the database
 */
export async function validateCartAction(cartItems = []) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return {
      isValid: true,
      items: [],
      subtotal: 0,
      shipping: 0,
      total: 0,
      errors: [],
    };
  }

  // Fetch store settings for shipping fee
  const settings = (await prisma.storeSettings.findFirst()) || {
    deliveryFee: 250,
    freeDeliveryThreshold: 5000,
  };

  const validatedItems = [];
  const errors = [];
  let subtotal = 0;

  for (const item of cartItems) {
    const { productId, variantId, quantity = 1 } = item;

    if (!productId) continue;

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }], take: 1 },
        variants: { where: { id: variantId || "non-existent" } },
      },
    });

    if (!product || !product.isActive || product.status !== "PUBLISHED") {
      errors.push(`A product in your cart is no longer available.`);
      continue;
    }

    let unitPrice = Number(product.basePrice);
    let availableStock = product.stock;
    let variantName = null;
    let sku = product.sku;

    if (variantId) {
      const variant = product.variants[0];
      if (!variant || !variant.isActive) {
        errors.push(`Selected option for "${product.name}" is no longer available.`);
        continue;
      }
      unitPrice = Number(variant.price);
      availableStock = variant.stock;
      variantName = variant.title;
      sku = variant.sku || product.sku;
    }

    // Validate MOQ rules
    const minQty = product.minimumQuantity || 1;
    const step = product.quantityIncrement || 1;

    let validQty = Math.max(minQty, Number(quantity) || 1);

    // Enforce step increments: (validQty - minQty) % step === 0
    if ((validQty - minQty) % step !== 0) {
      validQty = minQty + Math.ceil((validQty - minQty) / step) * step;
      errors.push(
        `Quantity for "${product.name}" was adjusted to ${validQty} to meet packaging increments of ${step}.`
      );
    }

    // Validate stock
    if (availableStock <= 0) {
      errors.push(`"${product.name}" is currently out of stock.`);
      continue;
    }

    if (validQty > availableStock) {
      validQty = availableStock;
      errors.push(
        `Only ${availableStock} units available for "${product.name}". Quantity adjusted.`
      );
    }

    const itemTotal = unitPrice * validQty;
    subtotal += itemTotal;

    validatedItems.push({
      productId: product.id,
      variantId: variantId || null,
      name: product.name,
      variantName,
      sku,
      slug: product.slug,
      unitPrice,
      quantity: validQty,
      totalPrice: itemTotal,
      imageUrl: product.images[0]?.url || "/images/premium-perfumes.JPG",
      availableStock,
      minimumQuantity: minQty,
      quantityIncrement: step,
    });
  }

  const deliveryFee = Number(settings.deliveryFee) || 250;
  const freeThreshold = Number(settings.freeDeliveryThreshold) || 5000;
  const shipping = subtotal >= freeThreshold ? 0 : deliveryFee;
  const total = subtotal + shipping;

  return {
    isValid: errors.length === 0,
    items: validatedItems,
    subtotal,
    shipping,
    total,
    freeDeliveryThreshold: freeThreshold,
    errors,
  };
}
