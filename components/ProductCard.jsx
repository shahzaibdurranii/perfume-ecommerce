import Link from "next/link";
import { Star } from "lucide-react";

export default function ProductCard({ product, forceNewBadge = false }) {
  if (!product) return null;

  const minVariantPrice =
    product.variants && product.variants.length > 0
      ? Math.min(...product.variants.map((v) => Number(v.price) || 0).filter((p) => p > 0))
      : null;
  const basePrice = Number(product.basePrice) > 0 ? Number(product.basePrice) : (minVariantPrice || 0);
  const compareAtPrice = product.compareAtPrice ? Number(product.compareAtPrice) : null;
  const hasDiscount = Boolean(compareAtPrice && compareAtPrice > basePrice);
  const discountPercent = hasDiscount
    ? Math.round(((compareAtPrice - basePrice) / compareAtPrice) * 100)
    : 0;

  // Stock check
  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const isOutOfStock = hasVariants
    ? product.variants.every((v) => (Number(v.stock) || 0) <= 0)
    : typeof product.stock === "number" && product.stock <= 0;

  // New badge
  const isRecent = Boolean(
    product.createdAt &&
      Date.now() - new Date(product.createdAt).getTime() < 30 * 24 * 60 * 60 * 1000
  );
  const isNew = forceNewBadge || Boolean(product.isNewArrival) || isRecent;

  // Images
  const primaryImg =
    product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const secondaryImg =
    product.images?.length > 1
      ? product.images.find((img) => img !== primaryImg) || product.images[1]
      : null;

  // Reviews
  const approvedReviews = Array.isArray(product.reviews) ? product.reviews : [];
  const reviewCount = approvedReviews.length > 0 ? approvedReviews.length : Number(product._count?.reviews || 0);
  const numericRating =
    approvedReviews.length > 0
      ? approvedReviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / approvedReviews.length
      : product.avgRating
      ? Number(product.avgRating)
      : null;

  const brandName =
    typeof product.brand === "string" ? product.brand : product.brand?.name;
  const categoryName =
    typeof product.category === "string"
      ? product.category
      : product.category?.name;

  // Dynamic button label
  const buttonText = hasVariants ? "Select Options" : "View Fragrance";

  return (
    <div className="group flex flex-col bg-white border border-gray-150 hover:border-gray-300 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md h-full">
      <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
        {/* Media Container */}
        <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
          {/* Primary Image */}
          <img
            src={primaryImg?.url || "/images/premium-perfumes.JPG"}
            alt={primaryImg?.altText || product.name}
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              secondaryImg ? "group-hover:opacity-0 group-hover:scale-105" : "group-hover:scale-105"
            }`}
            loading="lazy"
          />

          {/* Secondary Image (smooth flip on hover) */}
          {secondaryImg && (
            <img
              src={secondaryImg.url}
              alt={secondaryImg.altText || product.name}
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 scale-102 group-hover:scale-100 transition-all duration-700 ease-out"
              loading="lazy"
            />
          )}

          {/* Single Minimal Badge — Clean & Uncluttered */}
          {isOutOfStock ? (
            <span className="absolute top-2.5 left-2.5 bg-gray-900/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full z-10">
              Sold Out
            </span>
          ) : hasDiscount ? (
            <span className="absolute top-2.5 left-2.5 bg-[#1f3c2a] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full z-10 shadow-xs">
              -{discountPercent}%
            </span>
          ) : product.isBestSeller ? (
            <span className="absolute top-2.5 left-2.5 bg-[#B8860B] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full z-10 shadow-xs">
              Best Seller
            </span>
          ) : isNew ? (
            <span className="absolute top-2.5 left-2.5 bg-gray-900 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full z-10 shadow-xs">
              New
            </span>
          ) : null}
        </div>

        {/* Card Details */}
        <div className="p-2.5 sm:p-4 flex flex-col flex-1 justify-between space-y-1.5 sm:space-y-2">
          <div>
            {/* Brand or Category subtitle */}
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-gray-400 truncate">
              {brandName || categoryName || "Fragrance"}
            </p>

            {/* Title — Clean 2-line clamp with proportionate font size so full perfume names display */}
            <h3 className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-[#1f3c2a] transition-colors line-clamp-2 mt-0.5 leading-snug min-h-[2rem] sm:min-h-[2.5rem]">
              {product.name}
            </h3>

            {/* Rating Stars (Minimal & Clean) */}
            <div className="flex items-center gap-1 mt-1 text-[11px] min-h-[16px]">
              {reviewCount > 0 ? (
                <>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${
                          star <= Math.round(numericRating)
                            ? "text-amber-400 fill-amber-400"
                            : "text-gray-200 fill-none"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-[10px] ml-0.5">
                    ({reviewCount})
                  </span>
                </>
              ) : (
                <div className="flex items-center gap-0.5 opacity-35">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-300 fill-none" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="pt-1.5 sm:pt-2 border-t border-gray-100">
            <div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5">
              <span className="text-xs sm:text-base font-bold text-gray-900">
                {product.variants?.length > 1 && (!product.basePrice || Number(product.basePrice) === 0) ? "From " : ""}PKR {basePrice.toLocaleString()}
              </span>
              {product.unitOfMeasure && product.unitOfMeasure !== "Piece" && product.unitOfMeasure !== "pc" ? (
                <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
                  /{product.unitOfMeasure}
                </span>
              ) : null}
              {hasDiscount && (
                <span className="text-[10px] sm:text-xs text-gray-400 line-through ml-1">
                  PKR {compareAtPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Clean Action Button */}
            <span className="mt-2 block w-full py-1.5 sm:py-2 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-md border border-[#1f3c2a] text-[#1f3c2a] group-hover:bg-[#1f3c2a] group-hover:text-white transition-all duration-200">
              {buttonText}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
