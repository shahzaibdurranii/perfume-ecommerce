import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";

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
  const savingsAmount = hasDiscount ? compareAtPrice - basePrice : 0;

  // Stock check: if product has variants, check if any variant has stock > 0
  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const isOutOfStock = hasVariants
    ? product.variants.every((v) => (Number(v.stock) || 0) <= 0)
    : typeof product.stock === "number" && product.stock <= 0;

  // New badge: auto-applied for products created within 30 days, or explicitly forced via isNewArrival flag / prop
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
  const avgRating = numericRating ? numericRating.toFixed(1) : null;

  const brandName =
    typeof product.brand === "string" ? product.brand : product.brand?.name;
  const categoryName =
    typeof product.category === "string"
      ? product.category
      : product.category?.name;

  // Dynamic CTA label based on product type
  const catLower = (categoryName || "").toLowerCase();
  const nameLower = (product.name || "").toLowerCase();
  let ctaText = "View Details";
  if (catLower.includes("bottle") || nameLower.includes("bottle")) {
    ctaText = "View Bottle";
  } else if (catLower.includes("cap") || nameLower.includes("cap")) {
    ctaText = "View Cap";
  } else if (catLower.includes("box") || catLower.includes("packaging") || nameLower.includes("box") || nameLower.includes("packaging")) {
    ctaText = "View Packaging";
  } else if (catLower.includes("atomizer") || catLower.includes("pump") || nameLower.includes("atomizer") || nameLower.includes("pump")) {
    ctaText = "View Accessory";
  } else if (catLower.includes("perfume") || catLower.includes("attar") || catLower.includes("fragrance") || catLower.includes("oil") || catLower.includes("impression") || catLower.includes("scent") || nameLower.includes("perfume") || nameLower.includes("attar") || nameLower.includes("oil")) {
    ctaText = "View Fragrance";
  }

  return (
    <div className="luxury-card group flex flex-col overflow-hidden bg-white border border-[var(--color-border)] rounded-xs hover:border-[var(--color-gold)]/60 transition-all duration-400">
      <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
        {/* Media Container */}
        <div className="relative aspect-square w-full bg-[#FAF8F5] overflow-hidden">
          {/* Primary Image */}
          <img
            src={primaryImg?.url || "/images/premium-perfumes.JPG"}
            alt={primaryImg?.altText || product.name}
            className={`w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              secondaryImg ? "group-hover:opacity-0 group-hover:scale-105" : "group-hover:scale-105"
            }`}
            loading="lazy"
          />

          {/* Secondary Image (smooth flip on hover) */}
          {secondaryImg && (
            <img
              src={secondaryImg.url}
              alt={secondaryImg.altText || product.name}
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 scale-102 group-hover:scale-100 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
              loading="lazy"
            />
          )}

          {/* BADGES: Top Left (Status & Promotion Stack) */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {isOutOfStock ? (
              <span className="bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-2xs shadow-xs">
                Out of Stock
              </span>
            ) : (
              <>
                {hasDiscount && (
                  <span className="bg-[#B91C1C] text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-2xs shadow-xs">
                    -{discountPercent}% OFF
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="bg-gradient-to-r from-amber-600 to-amber-500 text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-2xs shadow-xs">
                    Best Seller
                  </span>
                )}
                {!product.isBestSeller && product.featured && (
                  <span className="bg-[var(--color-gold)] text-black text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider rounded-2xs shadow-xs">
                    Featured
                  </span>
                )}
              </>
            )}
          </div>

          {/* BADGES: Top Right (Freshness / New Arrival) */}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 z-10">
            {isNew && (
              <span className="bg-[#141414] text-[var(--color-gold)] border border-[var(--color-gold)]/40 text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest rounded-2xs shadow-xs select-none">
                NEW
              </span>
            )}
          </div>

          {/* Floating Action Overlay on Hover */}
          <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/60 via-black/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center pointer-events-none">
            <span className="w-full text-center py-1.5 px-3 bg-white/95 text-gray-900 text-[10px] font-medium tracking-[0.16em] uppercase rounded-xs shadow-md transition-colors flex items-center justify-center gap-1.5 border border-white/50">
              <span>{ctaText}</span>
              <ArrowRight className="w-3 h-3 text-[var(--color-gold)] group-hover:translate-x-0.5 transition-transform duration-300" />
            </span>
          </div>
        </div>

        {/* Card Details */}
        <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between space-y-2.5">
          <div>
            {/* Brand & Category Line */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {brandName && (
                <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-800 bg-gray-100 px-1.5 py-0.5 rounded-2xs">
                  {brandName}
                </span>
              )}
              {categoryName && (
                <span className="text-[10px] uppercase tracking-widest text-[var(--color-gold)] font-medium">
                  {categoryName}
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-xs sm:text-sm font-serif font-medium text-[var(--color-text)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-2 mt-1">
              {product.name}
            </h3>

            {/* Rating & Review Stars */}
            <div className="flex items-center gap-1.5 mt-1.5 text-[11px] min-h-[18px]">
              {reviewCount > 0 ? (
                <>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = star <= Math.round(numericRating);
                      return (
                        <Star
                          key={star}
                          className={`w-3 h-3 ${
                            isFilled
                              ? "text-amber-400 fill-amber-400"
                              : "text-gray-300 fill-none"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="font-semibold text-gray-800 text-[11px]">
                    {avgRating}
                  </span>
                  <span className="text-gray-400 text-[10px]">
                    ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
                  </span>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-3 h-3 text-gray-200 fill-none"
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-[10px]">
                    No reviews yet
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Pricing, Discount & MOQ Footer */}
          <div className="pt-2.5 border-t border-[var(--color-border-light)] space-y-1">
            <div className="flex items-baseline justify-between flex-wrap gap-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs sm:text-sm font-bold text-[var(--color-text)]">
                  {product.variants?.length > 1 && (!product.basePrice || Number(product.basePrice) === 0) ? "From " : ""}PKR {basePrice.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-[10px] sm:text-[11px] text-gray-400 line-through">
                    PKR {compareAtPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {hasDiscount && (
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-2xs border border-emerald-200">
                  Save PKR {savingsAmount.toLocaleString()}
                </span>
              )}
            </div>

            {/* MOQ Label */}
            {product.minimumQuantity > 1 && (
              <div className="text-[10px] text-gray-500 flex items-center justify-between font-mono pt-0.5">
                <span>Min. Order:</span>
                <span className="font-semibold text-gray-700">
                  {product.minimumQuantity} {product.unitOfMeasure || "Pieces"}
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
