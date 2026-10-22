/**
 * Formspree Email Notification Integration for Orders
 */

/**
 * Sends an email alert via Formspree when a customer places an order
 */
export async function sendOrderFormspreeNotification({ order, settings }) {
  try {
    // 1. Check if email notifications are enabled
    const isEnabled = settings?.orderEmailNotificationEnabled ?? true;
    if (!isEnabled) {
      return { success: false, reason: "notifications_disabled" };
    }

    // 2. Resolve Formspree endpoint URL
    let endpoint = (settings?.formspreeEndpoint || "").trim();
    if (!endpoint) {
      return { success: false, reason: "no_endpoint_configured" };
    }

    // Support Formspree form ID (e.g. "xpzgvnyq") or full URL ("https://formspree.io/f/xpzgvnyq")
    if (!endpoint.startsWith("http://") && !endpoint.startsWith("https://")) {
      endpoint = `https://formspree.io/f/${endpoint}`;
    }

    // 3. Format ordered items list
    const itemsList = Array.isArray(order.items)
      ? order.items
          .map(
            (item, i) =>
              `${i + 1}. ${item.productName}${item.variantName ? ` (${item.variantName})` : ""} - Qty: ${item.quantity} - PKR ${Number(item.totalPrice || item.unitPrice * item.quantity).toLocaleString()}`
          )
          .join("\n")
      : "No item details available";

    const isOnlineTransfer = order.paymentMethod === "BANK_TRANSFER";
    const paymentMethodLabel = isOnlineTransfer
      ? "Direct Bank Transfer / Online Advance"
      : "Cash on Delivery (COD)";

    const formattedDate = new Date(order.createdAt || Date.now()).toLocaleString("en-PK", {
      timeZone: "Asia/Karachi",
      dateStyle: "full",
      timeStyle: "medium",
    });

    // 4. Construct high-visibility Formspree payload
    const payload = {
      _subject: `New Order Alert: ${order.orderNumber} - ${order.customerName} (PKR ${Number(order.total).toLocaleString()})`,
      _replyto: order.email || undefined,
      orderNumber: order.orderNumber,
      orderDate: formattedDate,
      customerName: order.customerName,
      customerPhone: order.phone,
      customerEmail: order.email || "Not Provided",
      shippingAddress: order.address,
      city: order.city,
      postalCode: order.postalCode || "N/A",
      orderNotes: order.notes || "None",
      paymentMethod: paymentMethodLabel,
      paymentStatus: order.paymentStatus || "PENDING",
      subtotal: `PKR ${Number(order.subtotal).toLocaleString()}`,
      shippingFee: `PKR ${Number(order.shipping).toLocaleString()}`,
      totalAmount: `PKR ${Number(order.total).toLocaleString()}`,
      itemsCount: order.items?.length || 0,
      orderedItems: itemsList,
      hasPaymentScreenshot: isOnlineTransfer ? (order.paymentScreenshot ? "YES (Uploaded by Customer)" : "NO (Awaiting WhatsApp)") : "N/A (Cash on Delivery)",
      paymentScreenshotUrl: order.paymentScreenshot || (isOnlineTransfer ? "Not uploaded yet" : "N/A"),
      adminOrderUrl: `http://localhost:3000/admin/orders/${order.id || ""}`,
    };

    // 5. Send POST request to Formspree
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.warn("Formspree notification response failed:", response.status, errData);
      return { success: false, error: errData.error || `HTTP ${response.status}` };
    }

    return { success: true };
  } catch (error) {
    console.error("sendOrderFormspreeNotification error:", error);
    return { success: false, error: error.message };
  }
}
