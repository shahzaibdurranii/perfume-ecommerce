"use client"
import Link from "next/link"

export default function CategorySection() {
  const categories = [
    { name: "Mens", image: "/images/mens.jpg", href: "/mens" },
    { name: "Womens", image: "/images/womens.jpg", href: "/womens" },
    { name: "Unisex", image: "/images/unisex.jpg", href: "/unisex" },
  ]

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl md:text-4xl font-serif font-light text-black  text-center mb-10 tracking-wide">
        Shop by Category
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="relative group overflow-hidden rounded-xl shadow-md w-[280px] md:w-[320px] h-28 bg-black flex items-center justify-center text-white hover:bg-gray-900 transition duration-300"
          >
            <h3 className="text-xl md:text-2xl font-semibold tracking-wide">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  )
}
