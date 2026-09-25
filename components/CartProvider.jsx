"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "luxury_perfume_cart_v1";
const BUY_NOW_STORAGE_KEY = "luxury_perfume_buy_now_v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [buyNowItem, setBuyNowItem] = useState(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = sessionStorage.getItem(BUY_NOW_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Re-hydrate from storage on client mount to protect against SSR hydration loss
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        setItems(JSON.parse(storedCart));
      }
      const storedBuyNow =
        sessionStorage.getItem(BUY_NOW_STORAGE_KEY) ||
        localStorage.getItem(BUY_NOW_STORAGE_KEY);
      if (storedBuyNow) {
        setBuyNowItem(JSON.parse(storedBuyNow));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save items to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  // Sync buyNowItem to storage
  useEffect(() => {
    try {
      if (buyNowItem) {
        const serialized = JSON.stringify(buyNowItem);
        sessionStorage.setItem(BUY_NOW_STORAGE_KEY, serialized);
        localStorage.setItem(BUY_NOW_STORAGE_KEY, serialized);
      } else {
        sessionStorage.removeItem(BUY_NOW_STORAGE_KEY);
        localStorage.removeItem(BUY_NOW_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [buyNowItem]);

  function addToCart(product, variant = null, quantity = 1) {
    const minQty = variant?.minimumQuantity != null && variant.minimumQuantity > 0
      ? variant.minimumQuantity
      : (variant?.title && /carton|box/i.test(variant.title) ? 1 : (product.minimumQuantity || 1));
    const step = variant?.quantityIncrement != null && variant.quantityIncrement > 0
      ? variant.quantityIncrement
      : (variant?.title && /carton|box/i.test(variant.title) ? 1 : (product.quantityIncrement || 1));
    const unitOfMeasure = variant?.unitOfMeasure?.trim()
      || (variant?.title && /carton|box/i.test(variant.title) ? "Carton" : (product.unitOfMeasure || "Piece"));

    let initialQty = Math.max(minQty, Number(quantity) || minQty);
    if ((initialQty - minQty) % step !== 0) {
      initialQty = minQty + Math.ceil((initialQty - minQty) / step) * step;
    }

    const itemKey = variant ? `${product.id}-${variant.id}` : `${product.id}`;

    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.key === itemKey);
      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + initialQty;
        updated[existingIdx].quantity = newQty;
        return updated;
      }

      const unitPrice = variant ? Number(variant.price) : Number(product.basePrice);
      const primaryImg = product.images?.find((img) => img.isPrimary) || product.images?.[0];

      return [
        ...prev,
        {
          key: itemKey,
          productId: product.id,
          variantId: variant?.id || null,
          name: product.name,
          variantName: variant?.title || null,
          sku: variant?.sku || product.sku || null,
          slug: product.slug,
          unitPrice,
          quantity: initialQty,
          imageUrl: primaryImg?.url || "/images/premium-perfumes.JPG",
          minimumQuantity: minQty,
          quantityIncrement: step,
          unitOfMeasure,
          maxStock: variant ? variant.stock : product.stock,
        },
      ];
    });

    setIsDrawerOpen(true);
  }

  function updateQuantity(key, newQty) {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.key === key) {
            const minQty = item.minimumQuantity || 1;
            const step = item.quantityIncrement || 1;
            let qty = Math.max(minQty, Number(newQty) || minQty);

            // Enforce step
            if ((qty - minQty) % step !== 0) {
              qty = minQty + Math.round((qty - minQty) / step) * step;
            }

            if (item.maxStock && qty > item.maxStock) {
              qty = item.maxStock;
            }

            return { ...item, quantity: qty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(key) {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }

  function clearCart() {
    setItems([]);
  }

  function buyNow(product, variant = null, quantity = 1) {
    const minQty = variant?.minimumQuantity != null && variant.minimumQuantity > 0
      ? variant.minimumQuantity
      : (variant?.title && /carton|box/i.test(variant.title) ? 1 : (product.minimumQuantity || 1));
    const step = variant?.quantityIncrement != null && variant.quantityIncrement > 0
      ? variant.quantityIncrement
      : (variant?.title && /carton|box/i.test(variant.title) ? 1 : (product.quantityIncrement || 1));
    const unitOfMeasure = variant?.unitOfMeasure?.trim()
      || (variant?.title && /carton|box/i.test(variant.title) ? "Carton" : (product.unitOfMeasure || "Piece"));

    let initialQty = Math.max(minQty, Number(quantity) || minQty);
    if ((initialQty - minQty) % step !== 0) {
      initialQty = minQty + Math.ceil((initialQty - minQty) / step) * step;
    }

    const itemKey = variant ? `buynow-${product.id}-${variant.id}` : `buynow-${product.id}`;
    const unitPrice = variant ? Number(variant.price) : Number(product.basePrice);
    const primaryImg = product.images?.find((img) => img.isPrimary) || product.images?.[0];

    const newItem = {
      key: itemKey,
      productId: product.id,
      variantId: variant?.id || null,
      name: product.name,
      variantName: variant?.title || null,
      sku: variant?.sku || product.sku || null,
      slug: product.slug,
      unitPrice,
      quantity: initialQty,
      imageUrl: primaryImg?.url || "/images/premium-perfumes.JPG",
      minimumQuantity: minQty,
      quantityIncrement: step,
      unitOfMeasure,
      maxStock: variant ? variant.stock : product.stock,
      isBuyNow: true,
    };

    // 1. Explicitly close cart drawer so it never opens or overlays checkout!
    setIsDrawerOpen(false);

    // 2. Synchronously write to storage to guarantee availability immediately upon navigation
    if (typeof window !== "undefined") {
      try {
        const serialized = JSON.stringify(newItem);
        sessionStorage.setItem(BUY_NOW_STORAGE_KEY, serialized);
        localStorage.setItem(BUY_NOW_STORAGE_KEY, serialized);
      } catch {
        // ignore
      }
    }

    setBuyNowItem(newItem);
    return newItem;
  }

  function clearBuyNow() {
    setBuyNowItem(null);
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem(BUY_NOW_STORAGE_KEY);
        localStorage.removeItem(BUY_NOW_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        itemCount,
        subtotal,
        isDrawerOpen,
        setIsDrawerOpen,
        buyNowItem,
        buyNow,
        clearBuyNow,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
