import { products } from "@/data/products";
import ProductPageClient from "./ProductPageClient";
import { notFound } from "next/navigation";

// This is a Server Component to fetch data
export default async function ProductDetailPage({ params }) {
  // --- THIS IS THE FIX ---
  // We must 'await' the params promise to get its value.
  const { id } = await params; 
  // --- END OF FIX ---

  const product = products.find((p) => p.id === Number(id));

  // Handle product not found
  if (!product) {
    notFound(); // Triggers the 404 page
  }

  // Pass the server-fetched data to the Client Component
  return <ProductPageClient product={product} />;
}