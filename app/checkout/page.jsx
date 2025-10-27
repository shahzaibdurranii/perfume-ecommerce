"use client";

import { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation"; // To redirect if cart is empty
import { ShoppingCart } from "lucide-react";

export default function CheckoutPage() {
  const { cart } = useShop();
  const router = useRouter();

  // Redirect to home if cart is empty on mount (client-side)
  useEffect(() => {
    if (cart.length === 0) {
      router.push("/"); // Redirect to homepage or products page
    }
  }, [cart, router]);

  // --- Calculations ---
  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  
  // --- Dummy Shipping Cost ---
  // You can make this dynamic later (e.g., based on location or order value)
  const shippingCost = subtotal > 50 ? 0 : 5; // Example: Free shipping over $50
  
  const total = subtotal + shippingCost;

  // --- Form State (Optional - for controlled components) ---
  // You can add state management here if needed for validation later
  // const [formData, setFormData] = useState({ ... });
  // const handleInputChange = (e) => { ... };

  // --- Handle Form Submission (Dummy) ---
  const handlePlaceOrder = (e) => {
    e.preventDefault(); // Prevent default form submission
    // In a real app, you would:
    // 1. Get form data (e.g., using FormData or state)
    // 2. Validate the data
    // 3. Send the order details (cart items + form data) to your backend API
    // 4. On success, potentially clear the cart (context function needed) and redirect to a success page
    alert("Order Placed (Simulated - COD)!");
    // Example redirect (uncomment when you have a success page)
    // router.push('/order-success');
  };

  // Prevent rendering if cart is empty (avoids flicker before redirect)
  if (cart.length === 0) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12 text-center mt-20">
        <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500">Your cart is empty. Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 mt-20"> {/* Added mt-20 for navbar */}
      <h1 className="text-3xl md:text-4xl font-serif font-light text-center mb-10">
        Checkout
      </h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* === 1. SHIPPING DETAILS FORM === */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold border-b pb-3 mb-6">
            Shipping Information
          </h2>

          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-800 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full p-3 bg-white border border-gray-300 rounded-sm focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-800 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full p-3 bg-white border border-gray-300 rounded-sm focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-800 mb-1">
              Phone Number * <span className="text-xs text-gray-500">(For delivery updates)</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full p-3 bg-white border border-gray-300 rounded-sm focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-800 mb-1">
              Street Address *
            </label>
            <input
              type="text"
              id="address"
              name="address"
              required
              placeholder="House number and street name"
              className="w-full p-3 bg-white border border-gray-300 rounded-sm focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
          </div>

          {/* City */}
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-800 mb-1">
              City *
            </label>
            <input
              type="text"
              id="city"
              name="city"
              required
              className="w-full p-3 bg-white border border-gray-300 rounded-sm focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
          </div>
          
          {/* Country (Optional - assuming Pakistan for now) */}
          {/* You can add a select dropdown if needed */}
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-800 mb-1">
              Country
            </label>
            <input
              type="text"
              id="country"
              name="country"
              value="Pakistan" // Default value
              readOnly
              className="w-full p-3 bg-gray-100 border border-gray-300 rounded-sm cursor-not-allowed"
            />
          </div>

          {/* Order Notes (Optional) */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-800 mb-1">
              Order Notes (Optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Notes about your order, e.g., special delivery instructions."
              className="w-full p-3 bg-white border border-gray-300 rounded-sm focus:ring-1 focus:ring-black focus:border-black transition-all"
            ></textarea>
          </div>
        </div>

        {/* === 2. ORDER SUMMARY === */}
        <div className="bg-gray-50 p-6 rounded-md border border-gray-200 h-fit lg:sticky lg:top-24"> {/* Added sticky positioning */}
          <h2 className="text-2xl font-semibold border-b pb-3 mb-6">
            Your Order
          </h2>

          {/* Cart Items */}
          <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2"> {/* Added max-height and scroll */}
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center gap-4 border-b pb-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    width={50}
                    height={50}
                    className="object-cover rounded"
                  />
                  <div>
                    <h3 className="font-medium text-sm leading-tight">{item.product.name}</h3>
                    <p className="text-xs text-gray-500">
                      Size: {item.size} &times; {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium text-sm">
                  PKR {(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Calculation Summary */}
          <div className="space-y-3 border-b pb-4 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>PKR {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{shippingCost === 0 ? "Free" : `PKR ${shippingCost.toFixed(2)}`}</span>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between text-xl font-semibold mb-6">
            <span>Total</span>
            <span>PKR {total.toFixed(2)}</span>
          </div>

          {/* Payment Method Info */}
          <div className="bg-white border border-gray-200 p-4 rounded-md mb-6">
             <h3 className="font-semibold mb-2">Payment Method</h3>
             <p className="text-sm text-gray-600">
               Cash on Delivery (COD)
             </p>
             <p className="text-xs text-gray-500 mt-1">
               Pay with cash when your order is delivered.
             </p>
          </div>

          {/* Place Order Button */}
          <button
            type="submit"
            className="w-full bg-black text-white font-bold py-3.5 px-6 rounded-sm uppercase tracking-wider transition-all duration-300 hover:bg-gray-800"
          >
            Place Order (COD)
          </button>
           <p className="text-xs text-gray-500 mt-4 text-center">
             By placing your order, you agree to our Terms & Conditions.
           </p>
        </div>
      </form>
    </div>
  );
}