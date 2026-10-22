"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Shield,
  Truck,
  Award,
  ShoppingBag,
  CreditCard,
  Plus,
  Minus,
  Star,
  Check,
  AlertCircle,
  CheckCircle2,
  Camera,
  X,
  Loader2,
  Maximize2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/components/CartProvider";
import { submitReviewAction, uploadReviewImageAction } from "@/app/actions/review.actions";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function ProductPageClient({
  product,
  relatedProducts = [],
  whatsappPhone = "923322510815",
}) {
  const router = useRouter();
  const { addToCart, buyNow, setIsDrawerOpen } = useCart();

  // Images setup
  const gallery = product.images?.length > 0
    ? product.images
    : [{ url: "/images/premium-perfumes.JPG", altText: product.name }];
  const [activeImage, setActiveImage] = useState(gallery[0]);

  // Options & Variants setup
  // selectedOptionValues: { "Size": "50ml", "Color": "Black" }
  const [selectedOptions, setSelectedOptions] = useState(() => {
    const initial = {};
    if (product.options?.length > 0) {
      for (const opt of product.options) {
        if (opt.values?.length > 0) {
          initial[opt.name] = opt.values[0].name;
        }
      }
    }
    return initial;
  });

  // Find matching variant based on selected options
  const matchedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) return null;

    return product.variants.find((v) => {
      const pairs = v.optionValues || [];
      // Every option in selectedOptions must match this variant
      return Object.entries(selectedOptions).every(([optName, valName]) => {
        return pairs.some(
          (p) =>
            p?.optionValue?.option?.name === optName &&
            p?.optionValue?.name === valName
        );
      });
    }) || product.variants[0];
  }, [product.variants, selectedOptions]);

  // Pricing & Stock
  const currentPrice = matchedVariant
    ? Number(matchedVariant.price)
    : Number(product.basePrice);
  const currentComparePrice = matchedVariant?.compareAtPrice
    ? Number(matchedVariant.compareAtPrice)
    : product.compareAtPrice
    ? Number(product.compareAtPrice)
    : null;
  const currentStock = Number(matchedVariant ? matchedVariant.stock : product.stock) || 0;
  const currentSku = matchedVariant?.sku || product.sku;
  const lowStockThreshold = Number(product.lowStockThreshold) || 5;
  const isLowStock = currentStock > 0 && currentStock <= lowStockThreshold;

  // MOQ rules, Unit of Measure & Custom Quantity Toggle
  const hasVariants = Boolean(product.options?.length > 0 && product.variants?.length > 0);
  const allowCustomQuantity = product.allowCustomQuantity !== false;

  // Dynamic Variant-level Packaging & MOQ Resolution:
  // 1. Check if matchedVariant has explicit minimumQuantity
  // 2. Fallback heuristic: if variant title matches carton/box -> default MOQ = 1
  // 3. Fallback to product.minimumQuantity (or 1)
  const activeMinQty = useMemo(() => {
    if (matchedVariant?.minimumQuantity != null && matchedVariant.minimumQuantity > 0) {
      return matchedVariant.minimumQuantity;
    }
    if (matchedVariant?.title && /carton|box/i.test(matchedVariant.title)) {
      return 1;
    }
    return product.minimumQuantity || 1;
  }, [matchedVariant, product.minimumQuantity]);

  const activeStep = useMemo(() => {
    if (matchedVariant?.quantityIncrement != null && matchedVariant.quantityIncrement > 0) {
      return matchedVariant.quantityIncrement;
    }
    if (matchedVariant?.title && /carton|box/i.test(matchedVariant.title)) {
      return 1;
    }
    return product.quantityIncrement || 1;
  }, [matchedVariant, product.quantityIncrement]);

  const activeUnit = useMemo(() => {
    if (matchedVariant?.unitOfMeasure?.trim()) {
      return matchedVariant.unitOfMeasure.trim();
    }
    if (matchedVariant?.title && /carton|box/i.test(matchedVariant.title)) {
      return "Carton";
    }
    return product.unitOfMeasure || "Piece";
  }, [matchedVariant, product.unitOfMeasure]);

  const [quantity, setQuantity] = useState(activeMinQty);

  // Automatically snap quantity to active variant's MOQ when switching variants
  useEffect(() => {
    setQuantity(activeMinQty);
  }, [activeMinQty, matchedVariant?.id]);

  // Cart Add Success State
  const [added, setAdded] = useState(false);

  function handleQuantityChange(delta) {
    const newQty = quantity + delta * activeStep;
    if (newQty >= activeMinQty && (!currentStock || newQty <= currentStock)) {
      setQuantity(newQty);
    }
  }

  function handleAddToCart() {
    addToCart(product, matchedVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  function handleBuyNow() {
    setIsDrawerOpen(false);
    buyNow(product, matchedVariant, quantity);
    router.push("/checkout?buyNow=1");
  }

  function handleWhatsAppOrder() {
    const variantTitle = matchedVariant ? `(${matchedVariant.title})` : "";
    const unitLabel = activeUnit ? ` ${activeUnit}` : "";
    const msg = `Hello! I would like to order:
*Product:* ${product.name} ${variantTitle}
*Quantity:* ${quantity}${unitLabel}
*Total:* PKR ${(currentPrice * quantity).toLocaleString()}
*SKU:* ${currentSku || "N/A"}

Please confirm availability and delivery details.`;

    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Review Form State
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewImages, setReviewImages] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [activeBottomTab, setActiveBottomTab] = useState("description");

  async function handleImageUpload(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    if (reviewImages.length + files.length > 5) {
      setReviewError("You can upload a maximum of 5 images per review.");
      return;
    }
    setUploadingImages(true);
    setReviewError("");
    try {
      const uploadedUrls = [];
      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          setReviewError("Only image files (JPG, PNG, WebP) are allowed.");
          continue;
        }
        if (file.size > 10 * 1024 * 1024) {
          setReviewError("Each image must be under 10MB.");
          continue;
        }
        const fd = new FormData();
        fd.append("file", file);
        const res = await uploadReviewImageAction(fd);
        if (res.success && res.url) {
          uploadedUrls.push(res.url);
        } else {
          setReviewError(res.error || "Failed to upload image.");
        }
      }
      if (uploadedUrls.length > 0) {
        setReviewImages((prev) => [...prev, ...uploadedUrls].slice(0, 5));
      }
    } catch {
      setReviewError("An error occurred while uploading photos.");
    } finally {
      setUploadingImages(false);
      e.target.value = "";
    }
  }

  function removeReviewImage(indexToRemove) {
    setReviewImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  }

  async function handleReviewSubmit(e) {
    e.preventDefault();
    setReviewSubmitting(true);
    setReviewSuccess("");
    setReviewError("");

    try {
      const res = await submitReviewAction({
        productId: product.id,
        customerName: reviewName,
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment,
        images: reviewImages,
      });

      if (res.success) {
        setReviewSuccess(res.message);
        setReviewName("");
        setReviewTitle("");
        setReviewComment("");
        setReviewImages([]);
      } else {
        setReviewError(res.error || "Failed to submit review.");
      }
    } catch {
      setReviewError("Error submitting review.");
    } finally {
      setReviewSubmitting(false);
    }
  }

  const reviews = product.reviews || [];
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  // Format and prioritize dynamic category attributes (SELECT/MULTISELECT, TEXT, NUMBER, BOOLEAN)
  const formattedAttributes = (product.attributeValues || [])
    .map((av) => {
      let displayVal = "";
      if (av.selectedValues) {
        try {
          const parsed = JSON.parse(av.selectedValues);
          displayVal = Array.isArray(parsed) ? parsed.filter(Boolean).join(", ") : String(parsed);
        } catch {
          displayVal = av.selectedValues;
        }
      }
      if (!displayVal && av.textValue && av.textValue.trim()) {
        displayVal = av.textValue.trim();
      }
      if (!displayVal && av.numberValue !== null && av.numberValue !== undefined && av.attribute?.type === "NUMBER") {
        displayVal = av.numberValue.toString();
      }
      if (!displayVal && av.booleanValue !== null && av.booleanValue !== undefined && av.attribute?.type === "BOOLEAN") {
        displayVal = av.booleanValue ? "Yes" : "No";
      }

      return {
        id: av.id,
        name: av.attribute?.name || "Specification",
        displayVal: displayVal?.trim() || "",
      };
    })
    .filter((a) => Boolean(a.displayVal));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Product Hero Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left: Interactive Image Gallery */}
        <div className="space-y-4">
          <div className="relative w-full aspect-square border border-[var(--color-border)] overflow-hidden bg-white luxury-card group">
            <Image
              src={activeImage.url}
              alt={activeImage.altText || product.name}
              fill
              className="object-cover transition-opacity duration-300"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            {/* Slider Handles (< and >) if more than 1 image */}
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentIndex = gallery.findIndex((img) => img.url === activeImage.url);
                    const prevIndex = (currentIndex - 1 + gallery.length) % gallery.length;
                    setActiveImage(gallery[prevIndex]);
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-gray-800 hover:text-[var(--color-gold)] shadow-md border border-gray-200/80 flex items-center justify-center transition-all opacity-80 group-hover:opacity-100 hover:scale-105 cursor-pointer z-10"
                  aria-label="Previous image"
                  title="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentIndex = gallery.findIndex((img) => img.url === activeImage.url);
                    const nextIndex = (currentIndex + 1) % gallery.length;
                    setActiveImage(gallery[nextIndex]);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-gray-800 hover:text-[var(--color-gold)] shadow-md border border-gray-200/80 flex items-center justify-center transition-all opacity-80 group-hover:opacity-100 hover:scale-105 cursor-pointer z-10"
                  aria-label="Next image"
                  title="Next image"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Subtle Image Index Counter Badge (e.g. 2 / 5) */}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono tracking-wider rounded-xs pointer-events-none z-10">
                  {gallery.findIndex((img) => img.url === activeImage.url) + 1} / {gallery.length}
                </div>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-20 border overflow-hidden shrink-0 transition-all ${
                    activeImage.url === img.url
                      ? "border-2 border-[var(--color-gold)] opacity-100"
                      : "border-gray-200 opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img.url} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details, Variant Selector, Actions */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap mb-2">
              {product.brand && (
                <Link
                  href={`/brands/${product.brand.slug}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[var(--color-ivory)] border border-[var(--color-gold)]/50 text-[var(--color-charcoal)] hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/10 text-[11px] uppercase tracking-widest font-semibold transition-all rounded-xs"
                >
                  {product.brand.name}
                </Link>
              )}
              {product.category && (
                <Link
                  href={`/categories/${product.category.slug}`}
                  className="text-[var(--color-gold)] text-xs tracking-[0.2em] uppercase font-medium hover:underline"
                >
                  {product.category.name}
                </Link>
              )}
              {product.isBestSeller && (
                <span className="inline-flex items-center px-2 py-0.5 bg-amber-500/10 border border-amber-500/50 text-amber-800 text-[10px] uppercase tracking-wider font-semibold rounded-2xs">
                  Best Seller
                </span>
              )}
              {(product.isNewArrival || (product.createdAt && Date.now() - new Date(product.createdAt).getTime() < 30 * 24 * 60 * 60 * 1000)) && (
                <span className="inline-flex items-center px-2 py-0.5 bg-[#141414] text-[var(--color-gold)] border border-[var(--color-gold)]/40 text-[10px] uppercase tracking-wider font-semibold rounded-2xs">
                  New Arrival
                </span>
              )}
              {product.featured && !product.isBestSeller && (
                <span className="inline-flex items-center px-2 py-0.5 bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/60 text-stone-900 text-[10px] uppercase tracking-wider font-semibold rounded-2xs">
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
              {product.name}
            </h1>

            {/* Rating Summary */}
            {averageRating ? (
              <div className="flex items-center gap-2 mt-2 text-xs text-[var(--color-text-secondary)]">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const isFilled = i < Math.round(Number(averageRating));
                    return (
                      <Star
                        key={i}
                        size={14}
                        className={
                          isFilled
                            ? "text-amber-400 fill-amber-400"
                            : "text-gray-300 fill-none"
                        }
                      />
                    );
                  })}
                </div>
                <span>{averageRating} / 5 ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-gray-200 fill-none"
                    />
                  ))}
                </div>
                <span>No reviews yet</span>
              </div>
            )}
          </div>

          {/* Pricing & Stock */}
          <div className="flex items-baseline gap-4 border-y border-[var(--color-border)] py-4">
            <span className="text-2xl font-semibold text-[var(--color-text)]">
              PKR {currentPrice.toLocaleString()}
              {activeUnit ? (
                <span className="text-base font-normal text-[var(--color-text-muted)] ml-1">
                  /{activeUnit === "Piece" ? "pc" : activeUnit}
                </span>
              ) : null}
            </span>
            {currentComparePrice && currentComparePrice > currentPrice && (
              <span className="text-sm text-[var(--color-text-muted)] line-through">
                PKR {currentComparePrice.toLocaleString()}
              </span>
            )}

            <div className="ml-auto">
              {currentStock > 0 ? (
                isLowStock ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-xs shadow-2xs animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Only {currentStock} left in stock - order soon!
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    In Stock ({currentStock} available)
                  </span>
                )
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xs">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  Currently Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {product.shortDescription}
            </p>
          )}

          {/* Dynamic Variant Selectors */}
          {product.options?.map((opt) => (
            <div key={opt.id} className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text)] block">
                {opt.name}: <span className="font-normal text-gray-500">{selectedOptions[opt.name]}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {opt.values.map((val) => {
                  const isSelected = selectedOptions[opt.name] === val.name;
                  return (
                    <button
                      key={val.id}
                      type="button"
                      onClick={() =>
                        setSelectedOptions({
                          ...selectedOptions,
                          [opt.name]: val.name,
                        })
                      }
                      className={`px-4 py-2 text-xs border uppercase tracking-wider font-medium transition-all ${
                        isSelected
                          ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-white shadow-xs"
                          : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-gold)] bg-white"
                      }`}
                    >
                      {val.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Quantity Selector (Only shown if allowCustomQuantity is true) */}
          {allowCustomQuantity ? (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold uppercase tracking-wider text-[var(--color-text)]">
                  Quantity ({activeUnit}):
                </span>
                {(activeMinQty > 1 || activeStep > 1) && (
                  <span className="text-[11px] text-[var(--color-gold)] font-medium">
                    Min order: {activeMinQty} {activeUnit === "Piece" ? "pcs" : activeUnit === "Gram" ? "g" : activeUnit === "Kg" ? "Kg" : activeUnit} {activeStep > 1 ? `(Multiples of ${activeStep})` : ""}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-[var(--color-border)] bg-white">
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= activeMinQty}
                    className="p-3 text-gray-500 hover:text-gray-900 disabled:opacity-30 transition-colors cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 text-sm font-semibold font-mono text-[var(--color-text)] min-w-[3.5rem] text-center">
                    {quantity} {activeUnit === "Gram" ? "g" : activeUnit === "Kg" ? "Kg" : activeUnit === "ml" ? "ml" : ""}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantityChange(1)}
                    disabled={currentStock && quantity >= currentStock}
                    className="p-3 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="text-xs text-[var(--color-text-secondary)]">
                  Total: <strong className="text-[var(--color-text)]">PKR {(currentPrice * quantity).toLocaleString()}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-[var(--color-text-secondary)] bg-gray-50/80 p-3 border border-gray-200/80 rounded-xs flex items-center justify-between">
              <span className="font-medium text-gray-700">
                Selected: <strong className="text-gray-900">{matchedVariant ? matchedVariant.title : product.name}</strong>
              </span>
              <span className="font-semibold text-gray-900">
                PKR {currentPrice.toLocaleString()}
              </span>
            </div>
          )}

          {/* Add to Cart, Buy Now & WhatsApp CTAs */}
          <div className="space-y-2.5 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={currentStock <= 0}
                className="w-full btn-luxury btn-luxury-dark !py-3.5 text-xs tracking-[0.15em] flex items-center justify-center gap-2 disabled:opacity-40"
              >
                <ShoppingBag size={15} />
                <span>{added ? "Added to Cart ✓" : "Add to Cart"}</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={currentStock <= 0}
                className="w-full btn-luxury btn-luxury-gold !py-3.5 text-xs tracking-[0.15em] flex items-center justify-center gap-2 disabled:opacity-40"
              >
                <CreditCard size={15} />
                <span>Buy Now</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="w-full btn-luxury !bg-[var(--color-whatsapp)] !border-[var(--color-whatsapp)] !text-white !py-3 text-xs tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <WhatsAppIcon size={18} />
              <span>Order via WhatsApp</span>
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-2 border-t border-[var(--color-border)] pt-5 text-center">
            <div className="flex flex-col items-center gap-1.5 py-2">
              <Shield className="w-5 h-5 text-[var(--color-gold)]" />
              <span className="text-[11px] text-[var(--color-text-secondary)]">100% Genuine</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 py-2">
              <Truck className="w-5 h-5 text-[var(--color-gold)]" />
              <span className="text-[11px] text-[var(--color-text-secondary)]">Nationwide Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 py-2">
              <Award className="w-5 h-5 text-[var(--color-gold)]" />
              <span className="text-[11px] text-[var(--color-text-secondary)]">Premium Grade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Product Information Tabs (AM Fragrances / Scents 'N Stories Style) */}
      <div className="border-t border-gray-200 pt-10 mt-10 space-y-8 max-w-5xl mx-auto">
        {/* Tab Headers */}
        <div className="flex items-center justify-center border-b border-gray-200 gap-4 sm:gap-10 overflow-x-auto scrollbar-hide">
          <button
            type="button"
            onClick={() => setActiveBottomTab("description")}
            className={`pb-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer border-b-2 -mb-px ${
              activeBottomTab === "description"
                ? "text-[#1f3c2a] border-[#1f3c2a]"
                : "text-gray-400 border-transparent hover:text-gray-800"
            }`}
          >
            Description
          </button>

          {formattedAttributes.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveBottomTab("notes")}
              className={`pb-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer border-b-2 -mb-px ${
                activeBottomTab === "notes"
                  ? "text-[#1f3c2a] border-[#1f3c2a]"
                  : "text-gray-400 border-transparent hover:text-gray-800"
              }`}
            >
              Fragrance Notes
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveBottomTab("delivery")}
            className={`pb-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer border-b-2 -mb-px ${
              activeBottomTab === "delivery"
                ? "text-[#1f3c2a] border-[#1f3c2a]"
                : "text-gray-400 border-transparent hover:text-gray-800"
            }`}
          >
            Delivery &amp; Guarantee
          </button>

          <button
            type="button"
            onClick={() => setActiveBottomTab("reviews")}
            className={`pb-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors cursor-pointer border-b-2 -mb-px ${
              activeBottomTab === "reviews"
                ? "text-[#1f3c2a] border-[#1f3c2a]"
                : "text-gray-400 border-transparent hover:text-gray-800"
            }`}
          >
            Reviews ({reviews.length})
          </button>
        </div>

        {/* Tab Contents */}
        <div className="py-2">
          {/* TAB 1: Description */}
          {activeBottomTab === "description" && (
            <div className="max-w-3xl mx-auto space-y-4 text-left animate-in fade-in duration-200">
              {product.description ? (
                product.description.includes("<") ? (
                  <div
                    className="rich-prose max-w-none text-sm text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                ) : (
                  <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.description}
                  </div>
                )
              ) : (
                <p className="text-xs text-gray-400 italic text-center">
                  No additional description available for this fragrance.
                </p>
              )}
            </div>
          )}

          {/* TAB 2: Fragrance Architecture & Notes */}
          {activeBottomTab === "notes" && formattedAttributes.length > 0 && (
            <div className="max-w-4xl mx-auto space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {formattedAttributes.map((attr) => (
                  <div
                    key={attr.id}
                    className="bg-gray-50/70 border border-gray-200 p-4 rounded-lg flex flex-col justify-between space-y-1.5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1f3c2a]">
                      {attr.name}
                    </span>
                    <p className="text-sm font-medium text-gray-900 leading-snug">
                      {attr.displayVal}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Delivery & Authenticity Guarantee */}
          {activeBottomTab === "delivery" && (
            <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in duration-200">
              <div className="bg-gray-50/70 border border-gray-200 p-5 rounded-lg space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] flex items-center gap-1.5">
                  <Truck size={15} />
                  <span>Nationwide Shipping</span>
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  • <strong>Karachi:</strong> Express delivery within 24–48 hours.<br />
                  • <strong>Nationwide (Pakistan):</strong> 3–5 working days with Cash on Delivery.<br />
                  • Real-time WhatsApp parcel tracking updates.
                </p>
              </div>

              <div className="bg-gray-50/70 border border-gray-200 p-5 rounded-lg space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] flex items-center gap-1.5">
                  <Shield size={15} />
                  <span>Authenticity &amp; Returns</span>
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  • 100% pure concentrated perfume oils and artisanal attars.<br />
                  • Non-alcoholic, skin-friendly long-lasting formulations.<br />
                  • Hassle-free exchange policy if damaged in transit.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: Customer Reviews */}
          {activeBottomTab === "reviews" && (
            <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-200">
              {/* Existing Reviews List */}
              {reviews.length > 0 ? (
                <div className="space-y-3">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-lg bg-gray-50/70 border border-gray-200 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={13}
                              className={
                                i < rev.rating
                                  ? "text-amber-400 fill-amber-400"
                                  : "text-gray-300 fill-none"
                              }
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-gray-400">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {rev.title && (
                        <h4 className="text-xs font-semibold text-gray-900">{rev.title}</h4>
                      )}
                      <p className="text-xs text-gray-700 leading-relaxed">
                        {rev.comment}
                      </p>
                      {(() => {
                        let parsedImages = [];
                        try {
                          if (rev.images) {
                            parsedImages = typeof rev.images === "string" ? JSON.parse(rev.images) : rev.images;
                          }
                        } catch {
                          parsedImages = [];
                        }
                        if (!parsedImages || parsedImages.length === 0) return null;
                        return (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {parsedImages.map((imgUrl, imgIdx) => (
                              <button
                                key={imgIdx}
                                type="button"
                                onClick={() => setLightboxImg(imgUrl)}
                                className="relative w-14 h-14 rounded-md border border-gray-200 overflow-hidden shrink-0 group hover:opacity-90 transition-opacity focus:outline-none cursor-pointer"
                              >
                                <img
                                  src={imgUrl}
                                  alt={`Customer review photo ${imgIdx + 1}`}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                              </button>
                            ))}
                          </div>
                        );
                      })()}
                      <span className="text-[11px] font-semibold text-[#1f3c2a] block">
                        — {rev.customerName}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-xs text-gray-400 italic py-4">
                  No customer reviews yet. Be the first to review this fragrance.
                </p>
              )}

              {/* Minimal Clean Write a Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="p-5 sm:p-6 space-y-4 bg-white border border-gray-200 rounded-lg shadow-2xs"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1f3c2a]">
                  Leave a Review
                </h3>

                {reviewSuccess && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 text-xs border border-emerald-200 rounded-md">
                    {reviewSuccess}
                  </div>
                )}
                {reviewError && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs border border-red-200 rounded-md">
                    {reviewError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Tariq Khan"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-xs focus:outline-none focus:border-[#1f3c2a]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-700 mb-1">
                      Rating (Stars) *
                    </label>
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-xs focus:outline-none focus:border-[#1f3c2a]"
                    >
                      <option value={5}>★★★★★ (5 Stars - Outstanding)</option>
                      <option value={4}>★★★★☆ (4 Stars - Very Good)</option>
                      <option value={3}>★★★☆☆ (3 Stars - Average)</option>
                      <option value={2}>★★☆☆☆ (2 Stars - Below Average)</option>
                      <option value={1}>★☆☆☆☆ (1 Star - Poor)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-700 mb-1">
                    Comments *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience regarding scent notes, longevity, and packaging..."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-xs focus:outline-none focus:border-[#1f3c2a]"
                  />
                </div>

                {/* Upload Photos */}
                <div>
                  <label className="block text-[11px] font-medium text-gray-700 mb-1">
                    Attach Photos (Optional)
                  </label>
                  {reviewImages.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {reviewImages.map((url, idx) => (
                        <div key={idx} className="relative w-14 h-14 border border-gray-200 rounded-md overflow-hidden group">
                          <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removeReviewImage(idx)}
                            className="absolute top-0.5 right-0.5 p-0.5 bg-black/70 hover:bg-red-600 text-white rounded-full transition-colors cursor-pointer"
                          >
                            <X size={10} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {reviewImages.length < 5 && (
                    <label className={`inline-flex items-center gap-1.5 px-3 py-1.5 border border-dashed border-gray-300 hover:border-gray-400 rounded-md text-xs text-gray-600 cursor-pointer bg-white ${uploadingImages ? "opacity-60 cursor-not-allowed" : ""}`}>
                      {uploadingImages ? (
                        <>
                          <Loader2 size={13} className="animate-spin text-gray-500" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Camera size={13} className="text-gray-500" />
                          <span>Add Photos</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploadingImages}
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={reviewSubmitting || uploadingImages}
                  className="px-5 py-2.5 bg-[#1f3c2a] hover:bg-[#162c1f] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {reviewSubmitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="space-y-6 pt-10 border-t border-gray-200">
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1f3c2a]">
                Complementary Fragrances
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mt-1">
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Modal for Review Images */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-3xl max-h-[90vh] bg-white rounded-xs overflow-hidden shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 p-1.5 bg-black/60 hover:bg-black text-white rounded-full z-10 transition-colors cursor-pointer"
              title="Close preview"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxImg}
              alt="Enlarged review photo"
              className="max-w-full max-h-[80vh] object-contain rounded-xs mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
