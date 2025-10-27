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
            className="relative group overflow-hidden rounded-xl shadow-md w-[280px] md:w-[320px]"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-[220px] md:h-[260px] object-cover transform group-hover:scale-110 transition duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-300"></div>
            <div className="absolute inset-0 flex items-center justify-center text-white">
              <h3 className="text-xl md:text-2xl font-semibold tracking-wide">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
