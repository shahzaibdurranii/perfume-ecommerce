"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { sendOrderFormspreeNotification } from "@/lib/formspree";
import { createOrderAccessToken, isValidOrderAccessToken } from "@/lib/order-access";
import { enforceRateLimit } from "@/lib/rate-limit";
import { canDeleteOrder } from "@/lib/constants";
import crypto from "crypto";

/**
 * Restore product/variant stock quantities for an order's items inside a Prisma transaction.
 */
async function restoreOrderItemsStock(tx, items = []) {
  for (const item of items) {
    const qty = Number(item.quantity) || 0;
    if (qty <= 0) continue;

    if (item.variantId) {
      await tx.productVariant.updateMany({
        where: { id: item.variantId },
        data: { stock: { increment: qty } },
      });
    } else if (item.productId) {
      await tx.product.updateMany({
        where: { id: item.productId },
        data: { stock: { increment: qty } },
      });
    }
  }
}

/**
 * Safely delete one or more orders inside an active Prisma transaction,
 * optionally restoring stock for orders that were not already cancelled.
 */
async function executeOrderDeletionsInTx(tx, orders, restoreStock = true) {
  if (restoreStock) {
    for (const order of orders) {
      // Cancelled orders already had stock restored when marked CANCELLED
      if (order.orderStatus !== "CANCELLED") {
        await restoreOrderItemsStock(tx, order.items);
      }
    }
  }

  const orderIds = orders.map((o) => o.id);
  const notificationLinks = orderIds.map((id) => `/admin/orders/${id}`);

  await tx.adminNotification.deleteMany({
    where: { link: { in: notificationLinks } },
  });

  await tx.order.deleteMany({
    where: { id: { in: orderIds } },
  });
}

/**
 * Atomic checkout order creation inside a database transaction
 */
export async function createOrderAction(data) {
  try {
    const {
      customerName,
      phone,
      email,
      address,
      city,
      postalCode,
      notes,
      items = [],
    } = data;

    if (!customerName?.trim()) {
      return { success: false, error: "Please enter your full name." };
    }
    if (!phone?.trim()) {
      return { success: false, error: "Please enter your contact phone number." };
    }
    if (!address?.trim()) {
      return { success: false, error: "Please enter your delivery street address." };
    }
    if (!city?.trim()) {
      return { success: false, error: "Please enter your delivery city." };
    }
    if (!Array.isArray(items) || items.length === 0) {
      return { success: false, error: "Your shopping cart is empty." };
    }

    const settings = (await prisma.storeSettings.findFirst()) || {
      deliveryFee: 250,
      freeDeliveryThreshold: 5000,
    };

    // Execute atomic transaction
    const order = await prisma.$transaction(async (tx) => {
      let subtotal = 0;
      const orderItemsData = [];

      for (const item of items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
          include: {
            images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }], take: 1 },
            variants: item.variantId ? { where: { id: item.variantId } } : false,
          },
        });

        if (!product || !product.isActive || product.status !== "PUBLISHED") {
          throw new Error(`Product "${product?.name || "Item"}" is no longer available.`);
        }

        let unitPrice = Number(product.basePrice);
        let availableStock = product.stock;
        let variantName = null;
        let sku = product.sku;

        if (item.variantId) {
          const variant = product.variants?.[0];
          if (!variant || !variant.isActive) {
            throw new Error(`Selected option for "${product.name}" is no longer available.`);
          }
          unitPrice = Number(variant.price);
          availableStock = variant.stock;
          variantName = variant.title;
          sku = variant.sku || product.sku;
        }

        const qty = Number(item.quantity);
        if (qty <= 0) {
          throw new Error(`Invalid quantity for "${product.name}".`);
        }

        if (availableStock < qty) {
          throw new Error(
            `Insufficient stock for "${product.name}". Only ${availableStock} units left.`
          );
        }

        const itemTotal = unitPrice * qty;
        subtotal += itemTotal;

        // Decrement stock
        if (item.variantId) {
          await tx.productVariant.update({
            where: { id: item.variantId },
            data: { stock: { decrement: qty } },
          });
        } else {
          await tx.product.update({
            where: { id: product.id },
            data: { stock: { decrement: qty } },
          });
        }

        orderItemsData.push({
          productId: product.id,
          variantId: item.variantId || null,
          productName: product.name,
          variantName,
          sku,
          unitPrice,
          quantity: qty,
          totalPrice: itemTotal,
          imageUrl: product.images[0]?.url || "/images/premium-perfumes.JPG",
        });
      }

      // Delivery charges are not calculated upfront; they are confirmed via WhatsApp based on parcel weight & city
      const shipping = 0;
      const total = subtotal;

      // Generate Order Number
      const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const randomPart = crypto.randomInt(100000, 1000000);
      const orderNumber = `ORD-${datePart}-${randomPart}`;

      // Create Order
      let newOrder;
      const orderCreateData = {
        orderNumber,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email?.trim() || null,
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode?.trim() || null,
        notes: notes?.trim() || null,
        // Payment is arranged by advance bank transfer after availability is confirmed.
        paymentMethod: "BANK_TRANSFER",
        paymentStatus: "PENDING",
        paymentScreenshot: null,
        orderStatus: "PENDING",
        subtotal,
        shipping,
        total,
        items: {
          create: orderItemsData,
        },
        timeline: {
          create: {
            status: "PENDING",
            title: "Order Placed",
            description: `Order request submitted. Product total: PKR ${subtotal.toLocaleString()}. Courier delivery charges will be calculated and confirmed via WhatsApp based on parcel weight & destination.`,
          },
        },
      };

      newOrder = await tx.order.create({ data: orderCreateData });

      // Create Admin Notification in Dashboard
      await tx.adminNotification.create({
        data: {
          type: "NEW_ORDER",
          title: `New Order: ${orderNumber}`,
          message: `${customerName.trim()} submitted an order request for PKR ${total.toLocaleString()}. Please confirm availability on WhatsApp.`,
          link: `/admin/orders/${newOrder.id}`,
        },
      });

      return newOrder;
    }, {
      maxWait: 20000,
      timeout: 60000,
    });

    // Send asynchronous Formspree email notification to Admin
    sendOrderFormspreeNotification({
      order: {
        ...order,
        items: data.items?.map((it, idx) => ({
          productName: it.productName || `Item #${idx + 1}`,
          variantName: it.variantName || null,
          quantity: it.quantity || 1,
          totalPrice: it.totalPrice || 0,
        })),
        paymentScreenshot: null,
      },
      settings,
    }).catch((err) => console.error("Formspree alert background error:", err));

    revalidatePath("/admin");
    revalidatePath("/admin/orders");

    return {
      success: true,
      orderNumber: order.orderNumber,
      accessToken: createOrderAccessToken(order.orderNumber),
      orderId: order.id,
      total: Number(order.total),
      paymentMethod: order.paymentMethod,
    };
  } catch (error) {
    console.error("Order creation transaction error:", error);
    return { success: false, error: error.message || "Failed to process order. Please try again." };
  }
}

/**
 * Fetch a single order by orderNumber or ID (used for order confirmation and admin)
 */
export async function getOrderAction(identifier, accessToken) {
  if (
    typeof identifier !== "string" ||
    !identifier.trim() ||
    !isValidOrderAccessToken(identifier.trim(), accessToken)
  ) {
    return null;
  }

  const order = await prisma.order.findFirst({
    where: {
      orderNumber: identifier.trim(),
    },
    include: {
      items: true,
      timeline: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  return order;
}

/**
 * Fetch orders for admin list with tabs and pagination
 */
export async function getOrdersAction({
  status,
  paymentStatus,
  search,
  page = 1,
  limit = 20,
} = {}) {
  await requireAdmin();

  const where = {
    ...(status && { orderStatus: status }),
    ...(paymentStatus && { paymentStatus }),
    ...(search?.trim() && {
      OR: [
        { orderNumber: { contains: search.trim(), mode: "insensitive" } },
        { customerName: { contains: search.trim(), mode: "insensitive" } },
        { phone: { contains: search.trim(), mode: "insensitive" } },
        { city: { contains: search.trim(), mode: "insensitive" } },
      ],
    }),
  };

  const [orders, total, counts] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        items: true,
        _count: { select: { items: true } },
      },
    }),
    prisma.order.count({ where }),
    prisma.order.groupBy({
      by: ["orderStatus"],
      _count: { id: true },
    }),
  ]);

  const statusCounts = counts.reduce((acc, curr) => {
    acc[curr.orderStatus] = curr._count.id;
    return acc;
  }, {});

  return {
    orders,
    total,
    totalPages: Math.ceil(total / limit),
    page,
    statusCounts,
  };
}

/**
 * Update order status (with stock restoration on cancellation)
 */
export async function updateOrderStatusAction(orderId, orderStatus, note = "") {
  await requireAdmin();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });

  if (!order) {
    return { success: false, error: "Order not found." };
  }

  const previousStatus = order.orderStatus;

  await prisma.$transaction(async (tx) => {
    // If transitioning to CANCELLED, restore stock
    if (orderStatus === "CANCELLED" && previousStatus !== "CANCELLED") {
      await restoreOrderItemsStock(tx, order.items);
    }

    // Update order status
    await tx.order.update({
      where: { id: orderId },
      data: { orderStatus },
    });

    // Add timeline entry
    await tx.orderTimeline.create({
      data: {
        orderId,
        status: orderStatus,
        title: `Status updated to ${orderStatus}`,
        description: note || `Order status changed from ${previousStatus} to ${orderStatus}.`,
      },
    });
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath(`/order-confirmation/${order.orderNumber}`);

  return { success: true };
}

/**
 * Update payment status (e.g. after verifying receipt on WhatsApp)
 */
export async function updatePaymentStatusAction(orderId, paymentStatus, note = "") {
  await requireAdmin();

  const order = await prisma.order.update({
    where: { id: orderId },
    data: { paymentStatus },
  });

  await prisma.orderTimeline.create({
    data: {
      orderId,
      status: paymentStatus,
      title: `Payment ${paymentStatus}`,
      description: note || `Payment status updated to ${paymentStatus}.`,
    },
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath(`/order-confirmation/${order.orderNumber}`);

  return { success: true };
}

/**
 * Permanently delete a single eligible order (unpaid Pending or Cancelled).
 */
export async function deleteOrderAction(orderId, { restoreStock = true } = {}) {
  try {
    await requireAdmin();

    if (typeof orderId !== "string" || !orderId.trim()) {
      return { success: false, error: "Invalid order ID." };
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId.trim() },
      include: { items: true },
    });

    if (!order) {
      return { success: false, error: "Order not found." };
    }

    if (!canDeleteOrder(order)) {
      const reason =
        order.paymentStatus === "PAID"
          ? "Paid orders cannot be deleted directly. Update payment status (e.g., to Refunded or Failed) and cancel the order first."
          : "Only Pending or Cancelled orders can be permanently deleted. Please cancel this order first.";
      return { success: false, error: reason };
    }

    await prisma.$transaction(async (tx) => {
      await executeOrderDeletionsInTx(tx, [order], restoreStock);
    });

    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${order.id}`);
    revalidatePath(`/order-confirmation/${order.orderNumber}`);
    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");

    return {
      success: true,
      restoredStock: restoreStock && order.orderStatus !== "CANCELLED",
    };
  } catch (error) {
    console.error("deleteOrderAction error:", error);
    return {
      success: false,
      error: "Failed to delete order. Please try again.",
    };
  }
}

/**
 * Permanently delete multiple eligible orders (unpaid Pending or Cancelled) in bulk.
 */
export async function deleteOrdersAction(orderIds = [], { restoreStock = true } = {}) {
  try {
    await requireAdmin();

    const uniqueIds = Array.from(
      new Set(
        (Array.isArray(orderIds) ? orderIds : []).filter(
          (id) => typeof id === "string" && id.trim().length > 0
        )
      )
    );

    if (uniqueIds.length === 0) {
      return { success: false, error: "Please select at least one order to delete." };
    }

    const result = await prisma.$transaction(
      async (tx) => {
        const orders = await tx.order.findMany({
          where: { id: { in: uniqueIds } },
          include: { items: true },
        });

        const deletableOrders = orders.filter(canDeleteOrder);
        const skippedCount = orders.length - deletableOrders.length;

        if (deletableOrders.length === 0) {
          return {
            success: false,
            error:
              "None of the selected orders can be deleted. Only unpaid Pending or Cancelled orders are eligible for deletion.",
          };
        }

        await executeOrderDeletionsInTx(tx, deletableOrders, restoreStock);

        return {
          success: true,
          deletedCount: deletableOrders.length,
          skippedCount,
        };
      },
      {
        maxWait: 20000,
        timeout: 60000,
      }
    );

    if (!result.success) {
      return result;
    }

    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath("/");

    return result;
  } catch (error) {
    console.error("deleteOrdersAction error:", error);
    return {
      success: false,
      error: "Failed to delete selected orders. Please try again.",
    };
  }
}

/**
 * Public customer order tracking lookup
 */
export async function trackOrderAction(orderNumber, phone = "", accessToken = "") {
  try {
    if (!(await enforceRateLimit("order-tracking", 20, 60 * 60 * 1000))) {
      return { success: false, error: "Too many tracking attempts. Please try again later." };
    }

    if (!orderNumber || typeof orderNumber !== "string" || !orderNumber.trim()) {
      return { success: false, error: "Please enter your Order Number." };
    }

    const clean = orderNumber.trim().replace(/^#/, "");
    const hasAccessToken = isValidOrderAccessToken(clean, accessToken);
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";

    if (!hasAccessToken && !cleanPhone) {
      return {
        success: false,
        error: "Please enter the phone number used for this order.",
      };
    }

    const order = await prisma.order.findFirst({
      where: {
        orderNumber: { equals: clean, mode: "insensitive" },
      },
      include: {
        items: true,
        timeline: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!order) {
      return {
        success: false,
        error: "No order found matching this order number. Please verify your order number and try again.",
      };
    }

    // If phone is provided, perform phone verification
    if (!hasAccessToken) {
      const inputDigits = cleanPhone.replace(/[^0-9]/g, "");
      const orderDigits = order.phone.replace(/[^0-9]/g, "");

      if (
        inputDigits.length < 7 ||
        orderDigits.length < 7 ||
        !orderDigits.endsWith(inputDigits.slice(-7)) ||
        !inputDigits.endsWith(orderDigits.slice(-7))
      ) {
        return {
          success: false,
          error: "The provided phone number does not match the contact details for this order.",
        };
      }
    }

    // Format safe serializable response
    return {
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        phone: undefined,
        email: undefined,
        address: undefined,
        city: order.city,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        subtotal: Number(order.subtotal),
        shipping: Number(order.shipping),
        discount: Number(order.discount),
        total: Number(order.total),
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString(),
        items: order.items.map((item) => ({
          id: item.id,
          productName: item.productName,
          variantName: item.variantName,
          sku: item.sku,
          unitPrice: Number(item.unitPrice),
          quantity: item.quantity,
          totalPrice: Number(item.totalPrice),
          imageUrl: item.imageUrl,
        })),
        timeline: order.timeline.map((t) => ({
          id: t.id,
          status: t.status,
          title: t.title,
          description: t.description,
          createdAt: t.createdAt.toISOString(),
        })),
        accessToken: createOrderAccessToken(order.orderNumber),
      },
    };
  } catch (error) {
    console.error("trackOrderAction error:", error);
    return {
      success: false,
      error: "Unable to look up order. Please try again later.",
    };
  }
}
