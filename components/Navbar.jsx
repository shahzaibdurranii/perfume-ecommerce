"use client";
import { useState } from "react";
import Link from "next/link"; // Make sure Link is imported
import Image from "next/image";
import { ShoppingCart, Heart, Menu, X } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { products } from "@/data/products";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  const { cart, removeFromCart, favorites, toggleFavorite } = useShop();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  const handleCartClick = () => {
    setFavoritesOpen(false);
    setCartOpen(!cartOpen);
  };

  const handleFavoritesClick = () => {
    setCartOpen(false);
    setFavoritesOpen(!favoritesOpen);
  };

  const closeAllDrawers = () => {
    setCartOpen(false);
    setFavoritesOpen(false);
  };

  const links = [
    { name: "Products", href: "/products" },
    { name: "Mens", href: "/mens" },
    { name: "Womens", href: "/womens" },
    { name: "Unisex", href: "/unisex" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full py-2 bg-black text-white z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center  px-6 md:px-14 py-2">
          <Link href="/" className=" font-semibold tracking-widest">
            <img src="\images\logoonlyicon.png" alt="logo" className="h-22 w-full inset-0  object-cover" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-gray-300 transition text-lg"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-5">
            <button onClick={handleFavoritesClick} className="relative">
              <Heart className="w-6 h-6 cursor-pointer hover:text-gray-300" />
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            <button onClick={handleCartClick} className="relative">
              <ShoppingCart className="w-6 h-6 cursor-pointer hover:text-gray-300" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>

            <button
              className="md:hidden block"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className={`fixed inset-0 bg-black text-white flex flex-col justify-center items-center space-y-8 z-40 transition-all duration-500 ${
            mobileOpen
              ? "opacity-100 visible translate-x-0"
              : "opacity-0 invisible -translate-x-full"
          }`}
        >
          <button
            className="absolute top-6 right-6 text-gray-400 hover:text-white"
            onClick={() => setMobileOpen(false)}
          >
            <X size={28} />
          </button>
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-medium hover:text-gray-400 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* Universal Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          cartOpen || favoritesOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
        onClick={closeAllDrawers}
      />

      {/* --- CART DRAWER (NEW MODERN DESIGN) --- */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white text-black shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Your Cart ({cart.length})
          </h2>
          <X
            className="cursor-pointer text-gray-500 hover:text-gray-900"
            onClick={() => setCartOpen(false)}
          />
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50">
            <ShoppingCart size={56} className="text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium text-lg">Your cart is empty.</p>
            <Link
              href="/products"
              onClick={() => setCartOpen(false)}
              className="mt-6 bg-black text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-lg bg-white border border-gray-200 shadow-sm"
                >
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    width={72}
                    height={72}
                    className="object-cover rounded-md"
                  />
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-semibold text-gray-900">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <p className="font-semibold text-gray-900">
                      PKR {(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      title="Remove item"
                      className="text-sm text-gray-500 hover:text-red-600 transition-colors mt-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-gray-100 p-6 bg-white">
              <div className="flex justify-between mb-4 text-lg">
                <span className="font-medium text-gray-700">Subtotal:</span>
                <span className="font-semibold text-gray-900">PKR {subtotal.toFixed(2)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="block w-full text-center bg-black text-white py-3 rounded-md hover:bg-gray-800 transition uppercase tracking-wider font-semibold text-base"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </div>

      {/* --- FAVORITES DRAWER (NEW MODERN DESIGN) --- */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white text-black shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ${
          favoritesOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Your Favorites ({favoriteProducts.length})
          </h2>
          <X
            className="cursor-pointer text-gray-500 hover:text-gray-900"
            onClick={() => setFavoritesOpen(false)}
          />
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50">
            <Heart size={56} className="text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium text-lg">You have no favorites yet.</p>
            <p className="text-sm text-gray-500 text-center px-8 mt-2">
              Click the heart icon on any product to save it here.
            </p>
            <Link
              href="/products"
              onClick={() => setFavoritesOpen(false)}
              className="mt-6 bg-black text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {favoriteProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-4 rounded-lg bg-white border border-gray-200 shadow-sm"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={72}
                    height={72}
                    className="object-cover rounded-md"
                  />
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-semibold text-gray-900">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500">{product.brand}</p>
                    <p className="font-semibold text-gray-900 mt-1">
                      PKR {product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end justify-center">
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      title="Remove from favorites"
                      className="text-sm text-gray-500 hover:text-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-gray-100 p-6 bg-white">
              <Link
                href="/favorites"
                onClick={() => setFavoritesOpen(false)}
                className="block w-full text-center bg-black text-white py-3 rounded-md hover:bg-gray-800 transition uppercase tracking-wider font-semibold text-base"
              >
                View All Favorites
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}