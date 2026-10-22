"use client";

import { useState, useId } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Upload,
  X,
  Plus,
  Trash2,
  Copy,
  Star,
  Check,
  Loader2,
  ArrowLeft,
  Layers,
  Info,
  Image as ImageIcon,
} from "lucide-react";
import { createProductAction, updateProductAction } from "@/app/actions/product.actions";
import { uploadMediaAction, deleteMediaAction } from "@/app/actions/media.actions";
import RichTextEditor from "@/components/admin/RichTextEditor";
import AlertModal from "@/components/admin/AlertModal";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function ProductForm({ product, categories = [], brands = [] }) {
  const router = useRouter();
  const isEditing = Boolean(product);

  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "warning",
  });

  // Section 1: Basic Information
  const [name, setName] = useState(product?.name || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [sku, setSku] = useState(product?.sku || "");
  const [categoryId, setCategoryId] = useState(product?.categoryId || "");
  const [brandId, setBrandId] = useState(product?.brandId || "");
  const [status, setStatus] = useState(product?.status || "PUBLISHED");
  const [featured, setFeatured] = useState(product ? Boolean(product.featured) : false);
  const [isBestSeller, setIsBestSeller] = useState(product ? Boolean(product.isBestSeller) : false);
  const [isNewArrival, setIsNewArrival] = useState(product ? Boolean(product.isNewArrival) : false);
  const [shortDescription, setShortDescription] = useState(product?.shortDescription || "");
  const [description, setDescription] = useState(product?.description || "");

  // Section 2: Pricing & Inventory Defaults
  const [basePrice, setBasePrice] = useState(product?.basePrice ? Number(product.basePrice) : "");
  const [compareAtPrice, setCompareAtPrice] = useState(
    product?.compareAtPrice ? Number(product.compareAtPrice) : ""
  );
  const [stock, setStock] = useState(product?.stock !== undefined ? product.stock : 0);
  const [lowStockThreshold, setLowStockThreshold] = useState(
    product?.lowStockThreshold !== undefined ? product.lowStockThreshold : 5
  );
  const [weight, setWeight] = useState(product?.weight || "");
  const [minimumQuantity, setMinimumQuantity] = useState(product?.minimumQuantity || 1);
  const [quantityIncrement, setQuantityIncrement] = useState(product?.quantityIncrement || 1);
  const [unitOfMeasure, setUnitOfMeasure] = useState(product?.unitOfMeasure || "Piece");
  const [allowCustomQuantity, setAllowCustomQuantity] = useState(
    product?.allowCustomQuantity !== undefined ? Boolean(product.allowCustomQuantity) : true
  );
  const [unitsPerPack, setUnitsPerPack] = useState(product?.unitsPerPack || "");
  const [unitsPerCarton, setUnitsPerCarton] = useState(product?.unitsPerCarton || "");

  // Section 3: Images [{ url, storagePath, altText, isPrimary }]
  const [images, setImages] = useState(
    product?.images?.map((img) => ({
      url: img.url,
      storagePath: img.storagePath,
      altText: img.altText || "",
      isPrimary: img.isPrimary,
    })) || []
  );

  // Dynamic Category Attributes & Parent Inheritance
  // Map attributeId -> { textValue, numberValue, booleanValue, selectedValues: [] }
  const selectedCategory = categories.find((c) => c.id === categoryId);
  const parentCategory = selectedCategory?.parentId
    ? categories.find((c) => c.id === selectedCategory.parentId)
    : null;

  // Inherit attributes from parent category and combine with subcategory's attributes
  const categoryAttributes = (() => {
    if (!selectedCategory) return [];
    const combined = [];
    const seenIds = new Set();

    // 1. Inherit from parent category first
    if (parentCategory?.attributes?.length) {
      for (const attr of parentCategory.attributes) {
        if (!seenIds.has(attr.id)) {
          seenIds.add(attr.id);
          combined.push({ ...attr, isInherited: true, sourceCategoryName: parentCategory.name });
        }
      }
    }

    // 2. Add subcategory's own attributes
    if (selectedCategory.attributes?.length) {
      for (const attr of selectedCategory.attributes) {
        if (!seenIds.has(attr.id)) {
          seenIds.add(attr.id);
          combined.push({ ...attr, isInherited: false, sourceCategoryName: selectedCategory.name });
        }
      }
    }

    return combined;
  })();
  const [attrValues, setAttrValues] = useState(() => {
    const map = {};
    if (product?.attributeValues) {
      for (const av of product.attributeValues) {
        let sel = [];
        try {
          if (av.selectedValues) sel = JSON.parse(av.selectedValues);
        } catch {
          sel = av.selectedValues ? [av.selectedValues] : [];
        }
        map[av.attributeId] = {
          textValue: av.textValue || "",
          numberValue: av.numberValue !== null && av.numberValue !== undefined ? av.numberValue : "",
          booleanValue: av.booleanValue !== null ? Boolean(av.booleanValue) : false,
          selectedValues: sel,
        };
      }
    }
    return map;
  });

  // Section 5: Dynamic Variant Options & Combinations
  // options: [ { name: "Size", values: ["30ml", "50ml"] }, { name: "Color", values: ["Clear", "Black"] } ]
  const [options, setOptions] = useState(() => {
    if (product?.options?.length) {
      return product.options.map((opt) => ({
        name: opt.name,
        values: opt.values.map((v) => v.name),
        inputValue: "",
      }));
    }
    return [];
  });

  // variants: [ { title, sku, price, compareAtPrice, stock, minimumQuantity, quantityIncrement, unitOfMeasure, isActive, optionValuePairs: [...] } ]
  const [variants, setVariants] = useState(() => {
    if (product?.variants?.length) {
      return product.variants.map((v) => ({
        id: v.id,
        title: v.title,
        sku: v.sku || "",
        price: Number(v.price) || 0,
        compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : "",
        stock: v.stock || 0,
        minimumQuantity: v.minimumQuantity !== null && v.minimumQuantity !== undefined ? v.minimumQuantity : "",
        quantityIncrement: v.quantityIncrement !== null && v.quantityIncrement !== undefined ? v.quantityIncrement : "",
        unitOfMeasure: v.unitOfMeasure || "",
        isActive: v.isActive,
        optionValuePairs: v.optionValues?.map((ov) => ({
          optionName: ov.optionValue.option.name,
          valueName: ov.optionValue.name,
        })) || [],
      }));
    }
    return [];
  });

  // Section 6: SEO
  const [seoTitle, setSeoTitle] = useState(product?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(product?.seoDescription || "");

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Select images from Media Library
  function handleSelectFromMedia(selected) {
    const items = Array.isArray(selected) ? selected : [selected];
    const newImgs = items.map((item, idx) => ({
      url: item.url,
      storagePath: item.storagePath || item.url.split("/").pop(),
      altText: name || item.name || "Product Image",
      isPrimary: images.length === 0 && idx === 0,
    }));

    const existingUrls = new Set(images.map((img) => img.url));
    const filtered = newImgs.filter((img) => !existingUrls.has(img.url));

    setImages((prev) => [...prev, ...filtered]);
  }

  // Handler for image upload to Supabase Storage
  async function handleImageUpload(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setError("");

    for (const file of files) {
      if (file.size > 25 * 1024 * 1024) {
        setError(`"${file.name}" exceeds the 25MB file size limit.`);
        continue;
      }

      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("bucket", "product-images");

        const res = await uploadMediaAction(formData);
        if (res.success) {
          setImages((prev) => [
            ...prev,
            {
              url: res.url,
              storagePath: res.storagePath,
              altText: name || "Product Image",
              isPrimary: prev.length === 0,
            },
          ]);
        } else {
          setError(res.error || "Failed to upload image.");
        }
      } catch (err) {
        setError(err?.message || "An error occurred during file upload.");
      }
    }
    setUploading(false);
  }

  function togglePrimaryImage(index) {
    setImages((prev) =>
      prev.map((img, idx) => ({
        ...img,
        isPrimary: idx === index ? !img.isPrimary : false,
      }))
    );
  }

  function setPrimaryImage(index) {
    togglePrimaryImage(index);
  }

  async function removeImage(index) {
    const imgToRemove = images[index];
    const updated = images.filter((_, idx) => idx !== index);
    if (updated.length > 0 && !updated.some((img) => img.isPrimary)) {
      updated[0].isPrimary = true;
    }
    setImages(updated);

    // Delete image file from Supabase Storage so it does not consume storage space
    if (imgToRemove?.storagePath || imgToRemove?.url) {
      try {
        await deleteMediaAction("product-images", imgToRemove.storagePath || imgToRemove.url);
      } catch (err) {
        console.error("Failed to delete image from Supabase Storage:", err);
      }
    }
  }

  // Variant Option Handlers
  function addOption() {
    setOptions([...options, { name: "", values: [], inputValue: "" }]);
  }

  function removeOption(index) {
    setOptions(options.filter((_, idx) => idx !== index));
  }

  function addValueToOption(optIdx) {
    const opt = options[optIdx];
    const val = opt.inputValue?.trim();
    if (!val || opt.values.includes(val)) return;

    const updated = [...options];
    updated[optIdx].values.push(val);
    updated[optIdx].inputValue = "";
    setOptions(updated);
  }

  function removeValueFromOption(optIdx, valIdx) {
    const updated = [...options];
    updated[optIdx].values = updated[optIdx].values.filter((_, idx) => idx !== valIdx);
    setOptions(updated);
  }

  // Generate Cartesian Product of Option Combinations
  function generateVariantCombinations() {
    const validOptions = options.filter((o) => o.name.trim() && o.values.length > 0);
    if (validOptions.length === 0) {
      setAlertState({
        isOpen: true,
        title: "Options Required",
        message: "Please add at least one option with values (e.g. Size: 30ml, 50ml) before generating variants.",
        type: "warning",
      });
      return;
    }

    // Cartesian product helper
    function cartesian(arr) {
      return arr.reduce(
        (a, b) => a.flatMap((d) => b.values.map((e) => [...d, { optionName: b.name.trim(), valueName: e }])),
        [[]]
      );
    }

    const combinations = cartesian(validOptions);

    const newVariants = combinations.map((combo) => {
      const title = combo.map((c) => c.valueName).join(" / ");
      const generatedSku = sku ? `${sku}-${combo.map((c) => c.valueName.replace(/\s+/g, "")).join("-")}` : "";

      // Check if variant with this title already exists to preserve custom price/stock
      const existing = variants.find((v) => v.title === title);
      if (existing) return existing;

      const isCartonOrBox = /carton|box/i.test(title);

      return {
        title,
        sku: generatedSku,
        price: basePrice || 0,
        compareAtPrice: compareAtPrice || "",
        stock: stock || 0,
        minimumQuantity: isCartonOrBox ? 1 : (minimumQuantity || 1),
        quantityIncrement: isCartonOrBox ? 1 : (quantityIncrement || 1),
        unitOfMeasure: isCartonOrBox ? "Carton" : (unitOfMeasure || "Piece"),
        isActive: true,
        optionValuePairs: combo,
      };
    });

    setVariants(newVariants);
  }

  function updateVariantField(index, field, value) {
    const updated = [...variants];
    updated[index][field] = value;
    setVariants(updated);
  }

  function removeVariant(index) {
    setVariants(variants.filter((_, idx) => idx !== index));
  }

  // Submit Handler
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Product Name is required.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      // Prepare category attribute values array strictly mapped to their attribute type
      const formattedAttrValues = Object.entries(attrValues).map(([attributeId, vals]) => {
        const attrDef = categoryAttributes.find((a) => a.id === attributeId);
        const type = attrDef?.type || "TEXT";
        return {
          attributeId,
          textValue: type === "TEXT" ? (vals.textValue?.trim() || null) : null,
          numberValue:
            type === "NUMBER" && vals.numberValue !== "" && vals.numberValue !== null && !isNaN(Number(vals.numberValue))
              ? Number(vals.numberValue)
              : null,
          booleanValue: type === "BOOLEAN" ? Boolean(vals.booleanValue) : null,
          selectedValues:
            type === "SELECT" || type === "MULTISELECT"
              ? vals.selectedValues || []
              : [],
        };
      });

      const payload = {
        name: name.trim(),
        slug: slug.trim() || undefined,
        sku: sku.trim() || null,
        categoryId: categoryId || null,
        brandId: brandId || null,
        status,
        featured,
        isBestSeller,
        isNewArrival,
        basePrice: Number(basePrice) || 0,
        compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
        stock: Number(stock) || 0,
        lowStockThreshold: Number(lowStockThreshold) || 5,
        weight: weight ? Number(weight) : null,
        minimumQuantity: Math.max(1, Number(minimumQuantity) || 1),
        quantityIncrement: Math.max(1, Number(quantityIncrement) || 1),
        unitOfMeasure: unitOfMeasure || "Piece",
        allowCustomQuantity: Boolean(allowCustomQuantity),
        unitsPerPack: unitsPerPack ? Number(unitsPerPack) : null,
        unitsPerCarton: unitsPerCarton ? Number(unitsPerCarton) : null,
        shortDescription: shortDescription.trim() || null,
        description: description.trim() || null,
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
        images,
        attributeValues: formattedAttrValues,
        options: options.map((opt) => ({
          name: opt.name.trim(),
          values: opt.values,
        })),
        variants: variants.map((v) => ({
          ...v,
          price: Number(v.price) || 0,
          compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : null,
          stock: Number(v.stock) || 0,
          minimumQuantity:
            v.minimumQuantity !== "" && v.minimumQuantity !== undefined && !isNaN(parseInt(v.minimumQuantity, 10))
              ? Math.max(1, parseInt(v.minimumQuantity, 10))
              : null,
          quantityIncrement:
            v.quantityIncrement !== "" && v.quantityIncrement !== undefined && !isNaN(parseInt(v.quantityIncrement, 10))
              ? Math.max(1, parseInt(v.quantityIncrement, 10))
              : null,
          unitOfMeasure: v.unitOfMeasure?.trim() || null,
        })),
      };

      let res;
      if (isEditing) {
        res = await updateProductAction(product.id, payload);
      } else {
        res = await createProductAction(payload);
      }

      if (res.success) {
        setSuccessMsg(isEditing ? "Product updated successfully!" : "Product published successfully!");
        router.push("/admin/products");
        router.refresh();
      } else {
        setError(res.error || "Failed to save product.");
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    } catch (err) {
      console.error("ProductForm handleSubmit error:", err);
      setError(err?.message || "An unexpected error occurred while saving product.");
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-3.5">
          <Link
            href="/admin/products"
            className="p-2 text-gray-500 hover:text-gray-900 border border-gray-300 bg-white rounded-xs transition-colors"
            title="Back to Products"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="text-2xl font-serif font-bold text-gray-900">
              {isEditing ? `Edit: ${product.name}` : "Create New Product"}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {isEditing ? "Update catalog details, variants, and pricing." : "Add a fresh product to your catalog."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-2.5 bg-white border border-gray-300 text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
          >
            <option value="PUBLISHED">Published (Live)</option>
            <option value="DRAFT">Draft (Hidden)</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs uppercase tracking-wider font-semibold transition-colors disabled:opacity-50 flex items-center gap-2 shadow-xs cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>{isEditing ? "Update Product" : "Publish Product"}</span>
            )}
          </button>
        </div>
      </div>

      {/* Error and Success Alerts */}
      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 text-xs rounded-xs flex items-start gap-3 shadow-xs">
          <span className="text-base leading-none">⚠️</span>
          <div className="flex-1">
            <p className="font-semibold text-red-900 mb-0.5">Unable to save product</p>
            <p className="text-red-700 leading-relaxed">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => setError("")}
            className="text-red-400 hover:text-red-800 font-bold px-1 text-sm cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-green-50 border-l-4 border-green-500 text-green-800 text-xs rounded-xs flex items-center gap-2.5 shadow-xs">
          <Check size={16} className="text-green-600 shrink-0" />
          <p className="font-semibold">{successMsg}</p>
        </div>
      )}

      {/* SECTION 1: BASIC DETAILS */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
          1. Basic Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Product Title *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Royal Amber Oud, Premium 50ml Glass Bottle"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none bg-white"
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.parent ? `${cat.parent.name} → ${cat.name}` : cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Brand / Designer
            </label>
            <select
              value={brandId}
              onChange={(e) => setBrandId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none bg-white"
            >
              <option value="">-- No Brand / Generic --</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              SKU (Stock Keeping Unit)
            </label>
            <input
              type="text"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g. PERF-001, BTL-50ML-CLR"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Custom URL Slug (Optional)
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="Leave blank to auto-generate from title"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Storefront Placement &amp; Badges
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* 1. Featured on Homepage */}
              <label
                className={`flex items-start gap-3 p-3.5 border rounded-xs cursor-pointer transition-all ${
                  featured
                    ? "border-[var(--color-gold)] bg-amber-50/50 shadow-xs ring-1 ring-[var(--color-gold)]/40"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-[var(--color-gold)] accent-[var(--color-gold)]"
                />
                <div>
                  <span className="block text-xs font-semibold text-gray-900">Featured Creations</span>
                  <span className="block text-[11px] text-gray-500 mt-0.5 leading-snug">
                    Display in top featured showcase on Homepage
                  </span>
                </div>
              </label>

              {/* 2. Best Seller */}
              <label
                className={`flex items-start gap-3 p-3.5 border rounded-xs cursor-pointer transition-all ${
                  isBestSeller
                    ? "border-[var(--color-gold)] bg-amber-50/50 shadow-xs ring-1 ring-[var(--color-gold)]/40"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={(e) => setIsBestSeller(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-[var(--color-gold)] accent-[var(--color-gold)]"
                />
                <div>
                  <span className="block text-xs font-semibold text-gray-900">Best Seller</span>
                  <span className="block text-[11px] text-gray-500 mt-0.5 leading-snug">
                    Display in Best Sellers section + Best Seller badge
                  </span>
                </div>
              </label>

              {/* 3. New Arrival */}
              <label
                className={`flex items-start gap-3 p-3.5 border rounded-xs cursor-pointer transition-all ${
                  isNewArrival
                    ? "border-[var(--color-gold)] bg-amber-50/50 shadow-xs ring-1 ring-[var(--color-gold)]/40"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isNewArrival}
                  onChange={(e) => setIsNewArrival(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-[var(--color-gold)] accent-[var(--color-gold)]"
                />
                <div>
                  <span className="block text-xs font-semibold text-gray-900">New Arrival</span>
                  <span className="block text-[11px] text-gray-500 mt-0.5 leading-snug">
                    Feature in Homepage "New Arrivals" section
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Short Description / Scent Teaser
          </label>
          <input
            type="text"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="A luxurious blend of oriental amber and rare oud with exceptional longevity."
            className="w-full px-3 py-2 border border-gray-300 text-xs focus:border-[var(--color-gold)] focus:outline-none"
          />
        </div>

        <RichTextEditor
          label="Full Description / Scent Profile & Specifications"
          value={description}
          onChange={setDescription}
          placeholder="Detailed description, scent notes (top, heart, base), craftsmanship, longevity, packaging info, and origin details..."
          minHeight="280px"
          bucket="product-images"
        />
      </div>

      {/* SECTION 2: MEDIA & GALLERY */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              2. Product Images &amp; Gallery
            </h2>
            <p className="text-xs text-gray-500">
              Upload high-resolution fragrance and packaging photos directly to Supabase Storage.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMediaModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black text-xs font-medium transition-colors rounded-xs"
            >
              <ImageIcon size={13} />
              <span>Select from Media Library</span>
            </button>
            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium rounded-xs">
              {uploading ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Upload size={13} />
              )}
              <span>Upload Photos</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {images.length === 0 ? (
          <div className="py-12 border-2 border-dashed border-gray-200 text-center rounded-xs space-y-3">
            <Upload className="w-8 h-8 text-gray-300 mx-auto" />
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-gray-700">No images added yet.</p>
              <p className="text-[11px] text-gray-400">
                Reuse an existing photo from your storage library or upload new files.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-black text-xs font-semibold rounded-xs transition-colors shadow-xs"
              >
                <ImageIcon size={14} />
                <span>Select from Media Library</span>
              </button>
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium rounded-xs">
                <Upload size={14} />
                <span>Upload from Device</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`relative group aspect-square border overflow-hidden rounded-xs bg-gray-50 flex flex-col justify-between transition-all ${
                  img.isPrimary
                    ? "border-2 border-[var(--color-gold)] ring-2 ring-[var(--color-gold)]/20 shadow-xs"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <img
                  src={img.url}
                  alt={img.altText || "Product photo"}
                  className="w-full h-full object-cover absolute inset-0"
                />

                {/* Top Badge */}
                <div className="relative z-10 p-1.5 flex items-center justify-between pointer-events-none">
                  {img.isPrimary ? (
                    <span className="bg-[var(--color-gold)] text-black text-[9px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-xs flex items-center gap-1">
                      <Star size={10} className="fill-current text-black" />
                      Primary
                    </span>
                  ) : (
                    <span />
                  )}
                </div>

                {/* Bottom Controls Bar */}
                <div className="relative z-10 p-1.5 bg-gradient-to-t from-black/85 via-black/50 to-transparent flex items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => togglePrimaryImage(idx)}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-xs transition-colors cursor-pointer ${
                      img.isPrimary
                        ? "bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-black font-semibold shadow-xs"
                        : "bg-white/90 hover:bg-white text-gray-800"
                    }`}
                    title={img.isPrimary ? "Click to unset primary" : "Click to set as primary image"}
                  >
                    <Star
                      size={12}
                      className={img.isPrimary ? "fill-current text-black" : "text-gray-500"}
                    />
                    <span>{img.isPrimary ? "Primary" : "Set Primary"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="p-1 bg-white/90 hover:bg-red-50 text-red-600 rounded-xs transition-colors cursor-pointer"
                    title="Delete Image"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 3: BASE PRICING, STOCK & PACKAGING RULES */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
          3. Base Pricing, Stock &amp; Packaging Rules
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Base Price (PKR) *
            </label>
            <input
              type="number"
              required
              value={basePrice}
              onChange={(e) => setBasePrice(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 text-xs font-semibold focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">Price per {unitOfMeasure || "unit"}</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Compare-at Price (PKR)
            </label>
            <input
              type="number"
              value={compareAtPrice}
              onChange={(e) => setCompareAtPrice(e.target.value)}
              placeholder="Original price"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none text-gray-500"
            />
            <span className="text-[10px] text-gray-400">Original strike-through</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Unit of Measurement (UOM)
            </label>
            <select
              value={unitOfMeasure}
              onChange={(e) => setUnitOfMeasure(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs bg-white focus:outline-none"
            >
              <option value="Piece">Piece / Item</option>
              <option value="Bottle">Bottle</option>
              <option value="Gram">Gram (g)</option>
              <option value="Kg">Kilogram (Kg)</option>
              <option value="ml">Milliliter (ml)</option>
              <option value="Tola">Tola (12ml / 11.66g)</option>
              <option value="Pack">Pack / Bundle</option>
              <option value="Carton">Master Carton</option>
            </select>
            <span className="text-[10px] text-gray-400">Measurement type</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Base Stock ({unitOfMeasure || "Units"})
            </label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">Available inventory</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Low Stock Alert ({unitOfMeasure || "Units"})
            </label>
            <input
              type="number"
              value={lowStockThreshold}
              onChange={(e) => setLowStockThreshold(e.target.value)}
              placeholder="5"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">Alert threshold</span>
          </div>
        </div>

        {/* MOQ & Increments */}
        <div className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Minimum Purchase Qty (MOQ)
            </label>
            <input
              type="number"
              min="1"
              value={minimumQuantity}
              onChange={(e) => setMinimumQuantity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">
              Min {minimumQuantity || 1} {unitOfMeasure ? (unitOfMeasure === "Gram" ? "g" : unitOfMeasure === "Kg" ? "Kg" : `${unitOfMeasure}s`) : "units"} (e.g. 1 for retail, 25 for bulk oil)
            </span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Quantity Increment Step
            </label>
            <input
              type="number"
              min="1"
              value={quantityIncrement}
              onChange={(e) => setQuantityIncrement(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">
              Multiples of (e.g. 25 {unitOfMeasure === "Gram" ? "g" : unitOfMeasure === "Kg" ? "Kg" : unitOfMeasure}, or 6/12 bottles)
            </span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Units Per Pack (Optional)
            </label>
            <input
              type="number"
              value={unitsPerPack}
              onChange={(e) => setUnitsPerPack(e.target.value)}
              placeholder="e.g. 6"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">Inner bundle or box count</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Units Per Master Carton
            </label>
            <input
              type="number"
              value={unitsPerCarton}
              onChange={(e) => setUnitsPerCarton(e.target.value)}
              placeholder="e.g. 144"
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
            <span className="text-[10px] text-gray-400">Total units per supplier carton</span>
          </div>
        </div>

        {/* Custom Quantity Stepper Toggle */}
        <div className="pt-3 border-t border-gray-100 flex items-start justify-between gap-4 bg-gray-50/60 p-3 rounded-xs border border-gray-100">
          <div className="space-y-0.5">
            <label htmlFor="allowCustomQuantity" className="text-xs font-semibold text-gray-900 cursor-pointer block">
              Allow Custom Quantity Stepper on Storefront
            </label>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              When enabled, customers can increment/decrement the quantity counter on the product page.
              <br />
              <strong className="text-gray-700 font-medium">Tip:</strong> Turn this <strong>OFF</strong> if you only sell predefined fixed sizes/variants (e.g. only 50ml, 100ml bottles) so customers only choose their variant without a separate quantity counter.
            </p>
          </div>
          <input
            id="allowCustomQuantity"
            type="checkbox"
            checked={allowCustomQuantity}
            onChange={(e) => setAllowCustomQuantity(e.target.checked)}
            className="w-4 h-4 text-[var(--color-charcoal)] border-gray-300 rounded-xs focus:ring-0 cursor-pointer mt-0.5"
          />
        </div>
      </div>

      {/* SECTION 4: DYNAMIC CATEGORY ATTRIBUTES (WITH PARENT INHERITANCE) */}
      {categoryAttributes.length > 0 && (
        <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              4. Category Attributes ({selectedCategory?.name}
              {parentCategory ? ` · inherited from ${parentCategory.name}` : ""})
            </h2>
            <p className="text-xs text-gray-500">
              Custom attributes configured for this category hierarchy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categoryAttributes.map((attr) => {
              const currentVal = attrValues[attr.id] || {
                textValue: "",
                numberValue: "",
                booleanValue: false,
                selectedValues: [],
              };

              return (
                <div key={attr.id} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium text-gray-700">
                      {attr.name} {attr.isRequired && <span className="text-red-500">*</span>}
                    </label>
                    {attr.isInherited && (
                      <span className="text-[10px] text-[var(--color-gold)] font-medium">
                        inherited
                      </span>
                    )}
                  </div>

                  {/* Render based on Attribute Type */}
                  {attr.type === "TEXT" && (
                    <input
                      type="text"
                      value={currentVal.textValue || ""}
                      onChange={(e) =>
                        setAttrValues({
                          ...attrValues,
                          [attr.id]: { ...currentVal, textValue: e.target.value },
                        })
                      }
                      placeholder={`Enter ${attr.name}...`}
                      className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
                    />
                  )}

                  {attr.type === "NUMBER" && (
                    <input
                      type="number"
                      value={currentVal.numberValue !== undefined ? currentVal.numberValue : ""}
                      onChange={(e) =>
                        setAttrValues({
                          ...attrValues,
                          [attr.id]: { ...currentVal, numberValue: e.target.value },
                        })
                      }
                      placeholder="0"
                      className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
                    />
                  )}

                  {attr.type === "BOOLEAN" && (
                    <label className="flex items-center gap-2 cursor-pointer pt-2">
                      <input
                        type="checkbox"
                        checked={Boolean(currentVal.booleanValue)}
                        onChange={(e) =>
                          setAttrValues({
                            ...attrValues,
                            [attr.id]: { ...currentVal, booleanValue: e.target.checked },
                          })
                        }
                        className="w-4 h-4 text-[var(--color-gold)]"
                      />
                      <span className="text-xs text-gray-700">Yes / Enabled</span>
                    </label>
                  )}

                  {attr.type === "SELECT" && (
                    <select
                      value={currentVal.selectedValues?.[0] || ""}
                      onChange={(e) =>
                        setAttrValues({
                          ...attrValues,
                          [attr.id]: { ...currentVal, selectedValues: [e.target.value] },
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none bg-white"
                    >
                      <option value="">-- Choose {attr.name} --</option>
                      {attr.options?.map((opt) => (
                        <option key={opt.id} value={opt.value}>
                          {opt.value}
                        </option>
                      ))}
                    </select>
                  )}

                  {attr.type === "MULTI_SELECT" && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {attr.options?.map((opt) => {
                        const isChecked = currentVal.selectedValues?.includes(opt.value);
                        return (
                          <label
                            key={opt.id}
                            className={`px-2 py-1 border text-xs cursor-pointer rounded-xs transition-colors ${
                              isChecked
                                ? "bg-[var(--color-gold-muted)] border-[var(--color-gold)] text-[var(--color-charcoal)] font-medium"
                                : "border-gray-200 text-gray-600 hover:bg-gray-50"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                const list = currentVal.selectedValues || [];
                                const nextList = e.target.checked
                                  ? [...list, opt.value]
                                  : list.filter((v) => v !== opt.value);
                                setAttrValues({
                                  ...attrValues,
                                  [attr.id]: { ...currentVal, selectedValues: nextList },
                                });
                              }}
                              className="hidden"
                            />
                            <span>{opt.value}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 5: DYNAMIC VARIANT COMBINATION BUILDER */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              5. Product Options &amp; Variants
            </h2>
            <p className="text-xs text-gray-500">
              Create multi-option combinations (e.g. Size: 30ml/50ml/100ml &times; Color: Clear/Black) with individual pricing &amp; inventory.
            </p>
          </div>
          <button
            type="button"
            onClick={addOption}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium"
          >
            <Plus size={14} />
            <span>Add Option (Size, Color...)</span>
          </button>
        </div>

        {/* Options Definition Blocks */}
        {options.map((opt, optIdx) => (
          <div
            key={optIdx}
            className="p-4 bg-gray-50 border border-gray-200 rounded-xs space-y-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-gray-500">Option {optIdx + 1}:</span>
              <input
                type="text"
                value={opt.name}
                onChange={(e) => {
                  const updated = [...options];
                  updated[optIdx].name = e.target.value;
                  setOptions(updated);
                }}
                placeholder="Option Name (e.g. Size, Color, Bottle Type)"
                className="px-3 py-1.5 bg-white border border-gray-300 text-xs w-64 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => removeOption(optIdx)}
                className="text-gray-400 hover:text-red-600 p-1 ml-auto"
                title="Remove Option"
              >
                <Trash2 size={15} />
              </button>
            </div>

            {/* Option Values */}
            <div className="pl-4 border-l-2 border-[var(--color-gold)] space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {opt.values.map((val, valIdx) => (
                  <span
                    key={valIdx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-gray-300 text-xs font-medium text-gray-800"
                  >
                    {val}
                    <button
                      type="button"
                      onClick={() => removeValueFromOption(optIdx, valIdx)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 max-w-sm">
                <input
                  type="text"
                  value={opt.inputValue || ""}
                  onChange={(e) => {
                    const updated = [...options];
                    updated[optIdx].inputValue = e.target.value;
                    setOptions(updated);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addValueToOption(optIdx);
                    }
                  }}
                  placeholder="Type value (e.g. 50ml, Black) & press Enter"
                  className="px-3 py-1 bg-white border border-gray-300 text-xs flex-1 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => addValueToOption(optIdx)}
                  className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-xs text-gray-800 font-medium"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}

        {options.length > 0 && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={generateVariantCombinations}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-gold)] hover:bg-[var(--color-espresso)] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <Layers size={14} />
              <span>Generate Combinations Matrix</span>
            </button>
          </div>
        )}

        {/* Variants Matrix Table */}
        {variants.length > 0 && (
          <div className="overflow-x-auto border border-gray-200 mt-4">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100 text-gray-700 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="px-3 py-2.5">Active</th>
                  <th className="px-3 py-2.5">Variant</th>
                  <th className="px-3 py-2.5">SKU</th>
                  <th className="px-3 py-2.5">Price (PKR) *</th>
                  <th className="px-3 py-2.5">Compare Price</th>
                  <th className="px-3 py-2.5">Stock</th>
                  <th className="px-3 py-2.5" title="Minimum purchase quantity for this variant">Min Qty</th>
                  <th className="px-3 py-2.5" title="Step increment for this variant">Step</th>
                  <th className="px-3 py-2.5" title="Unit label (e.g. Piece, Carton, Gram)">Unit</th>
                  <th className="px-3 py-2.5 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {variants.map((v, idx) => (
                  <tr
                    key={idx}
                    className={v.isActive ? "hover:bg-gray-50" : "opacity-40 bg-gray-50"}
                  >
                    <td className="px-3 py-2">
                      <input
                        type="checkbox"
                        checked={v.isActive}
                        onChange={(e) => updateVariantField(idx, "isActive", e.target.checked)}
                        className="w-4 h-4 text-[var(--color-gold)]"
                      />
                    </td>
                    <td className="px-3 py-2 font-medium text-gray-900">{v.title}</td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={v.sku || ""}
                        onChange={(e) => updateVariantField(idx, "sku", e.target.value)}
                        placeholder="SKU"
                        className="px-2 py-1 border border-gray-300 text-xs w-28"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={v.price}
                        onChange={(e) => updateVariantField(idx, "price", e.target.value)}
                        className="px-2 py-1 border border-gray-300 text-xs w-24 font-semibold"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={v.compareAtPrice || ""}
                        onChange={(e) => updateVariantField(idx, "compareAtPrice", e.target.value)}
                        className="px-2 py-1 border border-gray-300 text-xs w-24 text-gray-500"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={v.stock}
                        onChange={(e) => updateVariantField(idx, "stock", e.target.value)}
                        className="px-2 py-1 border border-gray-300 text-xs w-20"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        min="1"
                        value={v.minimumQuantity !== undefined && v.minimumQuantity !== null ? v.minimumQuantity : ""}
                        onChange={(e) => updateVariantField(idx, "minimumQuantity", e.target.value)}
                        placeholder={String(minimumQuantity || 1)}
                        className="px-2 py-1 border border-gray-300 text-xs w-16"
                        title="Leave blank to inherit product MOQ"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        min="1"
                        value={v.quantityIncrement !== undefined && v.quantityIncrement !== null ? v.quantityIncrement : ""}
                        onChange={(e) => updateVariantField(idx, "quantityIncrement", e.target.value)}
                        placeholder={String(quantityIncrement || 1)}
                        className="px-2 py-1 border border-gray-300 text-xs w-16"
                        title="Leave blank to inherit product Step"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={v.unitOfMeasure || ""}
                        onChange={(e) => updateVariantField(idx, "unitOfMeasure", e.target.value)}
                        placeholder={unitOfMeasure || "Piece"}
                        className="px-2 py-1 border border-gray-300 text-xs w-20"
                        title="e.g. Piece, Carton, Box, Gram"
                      />
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => removeVariant(idx)}
                        className="text-gray-400 hover:text-red-600 p-1"
                      >
                        <X size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SECTION 6: SEARCH ENGINE OPTIMIZATION (SEO) */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
          6. Search Engine Optimization (SEO)
        </h2>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            SEO Title
          </label>
          <input
            type="text"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            placeholder="Buy Royal Amber Oud Perfume in Pakistan | Original Fragrance"
            className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            SEO Description
          </label>
          <textarea
            rows={2}
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            placeholder="Order authentic Royal Amber Oud perfume oil online in Karachi and across Pakistan with Cash on Delivery..."
            className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200">
        <Link
          href="/admin/products"
          className="px-5 py-2.5 border border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-50 text-xs font-medium uppercase tracking-wider rounded-xs transition-colors w-full sm:w-auto text-center"
        >
          Cancel
        </Link>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-2.5 bg-white border border-gray-300 text-xs font-medium text-gray-700 focus:outline-none cursor-pointer"
          >
            <option value="PUBLISHED">Published (Live)</option>
            <option value="DRAFT">Draft (Hidden)</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs uppercase tracking-wider font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-xs cursor-pointer w-full sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>{isEditing ? "Update Product" : "Publish Product"}</span>
            )}
          </button>
        </div>
      </div>

      <AlertModal
        isOpen={alertState.isOpen}
        onClose={() => setAlertState((prev) => ({ ...prev, isOpen: false }))}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
      />

      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={handleSelectFromMedia}
        multiple={true}
        initialBucket="product-images"
        title="Select Product Images"
      />
    </form>
  );
}
