"use client";

import { createContext, useContext, useState, useEffect } from "react";

// Create the context
const ShopContext = createContext(null);

// Create the provider component
export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isMounted, setIsMounted] = useState(false); // To prevent hydration errors

  // Load from localStorage on mount (client-side only)
  useEffect(() => {
    setIsMounted(true);
    try {
      const localCart = localStorage.getItem("perfumeCart");
      const localFavorites = localStorage.getItem("perfumeFavorites");
      
      if (localCart) {
        setCart(JSON.parse(localCart));
      }
      if (localFavorites) {
        setFavorites(JSON.parse(localFavorites));
      }
    } catch (error) {
      console.error("Failed to parse localStorage:", error);
    }
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("perfumeCart", JSON.stringify(cart));
    }
  }, [cart, isMounted]);

  // Save to localStorage whenever favorites change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("perfumeFavorites", JSON.stringify(favorites));
    }
  }, [favorites, isMounted]);

  // --- Context Functions ---

  const addToCart = (product, size, quantity) => {
    setCart((prevCart) => {
      const cartItemId = `${product.srNo}-${size}`;
      const existingItem = prevCart.find((item) => item.id === cartItemId);

      if (existingItem) {
        // Update quantity
        return prevCart.map((item) =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        const newItem = {
          id: cartItemId,
          product,
          size,
          quantity,
        };
        return [...prevCart, newItem];
      }
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId) // Remove
        : [...prev, productId] // Add
    );
  };

  const isItemFavorite = (productId) => {
    return favorites.includes(productId);
  };

  return (
    <ShopContext.Provider
      value={{ cart, favorites, addToCart, removeFromCart, toggleFavorite, isItemFavorite }}
    >
      {children}
    </ShopContext.Provider>
  );
}

// Create a custom hook to use the context easily
export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
}