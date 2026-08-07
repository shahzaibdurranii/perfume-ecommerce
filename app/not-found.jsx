import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-[var(--color-ivory)] min-h-[70vh] flex items-center justify-center">
      <div className="max-w-md mx-auto px-6 py-16 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 border border-[var(--color-gold)] rounded-full mb-6">
          <AlertCircle className="w-8 h-8 text-[var(--color-gold)]" strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-serif font-light text-[var(--color-text)] mb-4">
          Page Not Found
        </h1>
        <div className="luxury-divider" />
        <p className="text-[var(--color-text-secondary)] mb-8">
          The page you are looking for does not exist or has been moved. Perhaps you can find what you're looking for by returning to our homepage or browsing our collections.
        </p>
        <div className="flex flex-col gap-4">
          <Link href="/" className="btn-luxury btn-luxury-dark">
            Return to Homepage
          </Link>
          <Link href="/products" className="btn-luxury btn-luxury-outline">
            Browse All Products
          </Link>
        </div>
      </div>
    </main>
  );
}
