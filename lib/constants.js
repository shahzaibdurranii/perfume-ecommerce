export const ORDER_STATUSES = {
  PENDING: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  CONFIRMED: { label: "Confirmed", color: "bg-blue-100 text-blue-800" },
  PROCESSING: { label: "Processing", color: "bg-indigo-100 text-indigo-800" },
  PACKED: { label: "Packed", color: "bg-purple-100 text-purple-800" },
  SHIPPED: { label: "Shipped", color: "bg-cyan-100 text-cyan-800" },
  DELIVERED: { label: "Delivered", color: "bg-green-100 text-green-800" },
  CANCELLED: { label: "Cancelled", color: "bg-red-100 text-red-800" },
  RETURN_REQUESTED: { label: "Return Requested", color: "bg-orange-100 text-orange-800" },
  RETURNED: { label: "Returned", color: "bg-gray-100 text-gray-800" },
};

export const DELETABLE_ORDER_STATUSES = ["PENDING", "CANCELLED"];

/**
 * Only unpaid Pending or Cancelled orders can be permanently deleted.
 */
export function canDeleteOrder(order) {
  if (!order) return false;
  return (
    DELETABLE_ORDER_STATUSES.includes(order.orderStatus) &&
    order.paymentStatus !== "PAID"
  );
}

export const PAYMENT_STATUSES = {
  PENDING: { label: "Pending", color: "bg-yellow-100 text-yellow-800" },
  AWAITING_VERIFICATION: { label: "Awaiting Verification", color: "bg-orange-100 text-orange-800" },
  PAID: { label: "Paid", color: "bg-green-100 text-green-800" },
  FAILED: { label: "Failed", color: "bg-red-100 text-red-800" },
  REFUNDED: { label: "Refunded", color: "bg-gray-100 text-gray-800" },
};

export const PAYMENT_METHODS = {
  BANK_TRANSFER: { label: "Bank Transfer / Advance Payment" },
};

export const ATTRIBUTE_TYPES = [
  { value: "TEXT", label: "Text Field" },
  { value: "NUMBER", label: "Numeric Field" },
  { value: "BOOLEAN", label: "Yes / No Toggle" },
  { value: "SELECT", label: "Single Select (Dropdown)" },
  { value: "MULTI_SELECT", label: "Multi Select (Checkboxes)" },
];

export const STORAGE_BUCKETS = {
  PRODUCTS: "product-images",
  CATEGORIES: "category-images",
  BLOG: "blog-images",
  TESTIMONIALS: "testimonial-images",
};
