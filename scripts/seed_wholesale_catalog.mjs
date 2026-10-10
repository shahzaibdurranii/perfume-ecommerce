import prisma from "../lib/prisma.js";
import { rawPdfProducts } from "./pdf_raw_data.mjs";

const DEFAULT_IMAGE_URL =
  "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/product-images/1791627894341-premium-perfumes.JPG";

const CATEGORY_DEFINITIONS = [
  {
    key: "Oriental",
    name: "Oriental Perfume Oils",
    slug: "oriental-perfume-oils",
    description:
      "Concentrated Middle Eastern and traditional oriental perfume oils, authentic attars, and pure fragrance compounds.",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/category-images/1790315814281-luxury-perfume-logo-design-con.avif",
    featured: true,
    sortOrder: 1,
  },
  {
    key: "French",
    name: "French Designer Impressions",
    slug: "french-designer-impressions",
    description:
      "High-grade concentrated French designer impression oils manufactured by top European fragrance houses (Givaudan, Seluz, Firmenich).",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/category-images/1790315418722-images2.jpg",
    featured: true,
    sortOrder: 2,
  },
  {
    key: "Bakhoors",
    name: "Bakhoors & Incense",
    slug: "bakhoors-incense",
    description:
      "Premium wholesale Arabian bakhoor chips, perfumed incense sticks, oud wood tablets, and home fragrance compounds.",
    image: DEFAULT_IMAGE_URL,
    featured: true,
    sortOrder: 3,
  },
  {
    key: "Specialities",
    name: "Specialities & Pure Compounds",
    slug: "specialities-compounds",
    description:
      "Rare specialty fragrance formulations, pure fragrance compounds, and proprietary master blends.",
    image: DEFAULT_IMAGE_URL,
    featured: false,
    sortOrder: 4,
  },
  {
    key: "Packing",
    name: "Packaging & Glass Bottles",
    slug: "packaging-bottles",
    description:
      "Wholesale empty perfume glass bottles, crystal attar tola bottles, fine-mist atomizers, caps, and packaging boxes.",
    image: DEFAULT_IMAGE_URL,
    featured: true,
    sortOrder: 5,
  },
];

const BRAND_NAME_MAP = {
  AFNAN: "Afnan",
  "AHMED AL MAGHRIBI": "Ahmed Al Maghribi",
  AJMAL: "Ajmal",
  "AL EMARATIYA": "Al Emaratiya",
  "AL REHAB": "Al Rehab",
  "ALEZZ OUD": "Alezz Oud",
  AMOUAGE: "Amouage",
  "ARABIAN OUD": "Arabian Oud",
  ARABIC: "Arabic & Traditional Attars",
  ARMAF: "Armaf",
  ARMANI: "Armani",
  AZZARO: "Azzaro",
  "BILLIE EILISH": "Billie Eilish",
  BURBERRY: "Burberry",
  BVLGARI: "Bvlgari",
  BYREDO: "Byredo",
  "CALVIN KLEIN": "Calvin Klein",
  "CAROLINA HERRERA": "Carolina Herrera",
  CHANEL: "Chanel",
  CHOPARD: "Chopard",
  "CHRISTIANO RONALDO": "Cristiano Ronaldo",
  "CLIVE CHRISTIAN": "Clive Christian",
  CREED: "Creed",
  "DAVID BECKHAM": "David Beckham",
  DAVIDOFF: "Davidoff",
  DIOR: "Dior",
  DKNY: "DKNY",
  "DOLCE GABBANA": "Dolce & Gabbana",
  DUNHILL: "Dunhill",
  "EMPORIO ARMANI": "Emporio Armani",
  "ESCENTRIC MOLECULES": "Escentric Molecules",
  "ESSENTIAL PARFUMS": "Essential Parfums",
  "ESTEE LAUDER": "Estée Lauder",
  "EX NIHILO": "Ex Nihilo",
  FENDI: "Fendi",
  FERRARI: "Ferrari",
  FOGG: "Fogg",
  "FRAGRANCE DU BOIS": "Fragrance Du Bois",
  "FREDERIC MALLE": "Frederic Malle",
  "GIORGIO ARMANI": "Giorgio Armani",
  GISSA: "Gissa",
  GIVENCHY: "Givenchy",
  "GLOBAL HOUSE": "Global House Fragrances",
  GUCCI: "Gucci",
  GUERLAIN: "Guerlain",
  "GUY LAROCHE": "Guy Laroche",
  HERMES: "Hermès",
  "HUGO BOSS": "Hugo Boss",
  ILHAM: "Ilham",
  INCENSE: "Incense & Bakhoor",
  INITIO: "Initio Parfums Prives",
  "ISSEY MIYAKE": "Issey Miyake",
  "J.": "J. Junaid Jamshed",
  "JACQUES BOGART": "Jacques Bogart",
  "JEREMY FRAGRANCE": "Jeremy Fragrance",
  "JOOP!": "Joop!",
  JPG: "Jean Paul Gaultier",
  KAJAL: "Kajal Perfumes",
  KAYALI: "Kayali",
  KILIAN: "Kilian Paris",
  LACOSTE: "Lacoste",
  LANCOME: "Lancôme",
  LATTAFA: "Lattafa",
  "LE LABO": "Le Labo",
  "LOUIS VUITTON": "Louis Vuitton",
  "MAISON CRIVELLI": "Maison Crivelli",
  MANCERA: "Mancera",
  "MARC ANTOINE BARROIS": "Marc-Antoine Barrois",
  MEDORA: "Medora",
  MFK: "Maison Francis Kurkdjian",
  "MONT BLANC": "Montblanc",
  MONTALE: "Montale Paris",
  NASOMATTO: "Nasomatto",
  NISHANE: "Nishane",
  "ORMONDE JAYNE": "Ormonde Jayne",
  "ORTO PARISI": "Orto Parisi",
  PACKAGING: "Packaging & Bottles",
  "PACO RABANNE": "Paco Rabanne",
  "PARFUMS DE MARLY": "Parfums de Marly",
  PENHALIGONS: "Penhaligon's",
  PRADA: "Prada",
  "PREMIUM HOUSE": "Premium House Compounds",
  RASASI: "Rasasi",
  "REMY LATOUR": "Remy Latour",
  "REMY MARQUIS": "Remy Marquis",
  REVLON: "Revlon",
  "ROGER & GALLET": "Roger & Gallet",
  "ROJA DOVE": "Roja Parfums",
  SERIS: "Seris",
  SOSPIRO: "Sospiro",
  "STEPHANE HUMBERT LUCAS 777": "Stéphane Humbert Lucas 777",
  "SWISS ARABIAN": "Swiss Arabian",
  "THE SPIRIT OF DUBAI": "The Spirit of Dubai",
  "THIERRY MUGLER": "Mugler",
  "THOMAS KOSMALA": "Thomas Kosmala",
  "TIZIANA TERENZI": "Tiziana Terenzi",
  "TOM FORD": "Tom Ford",
  "TOMMY HILFIGER": "Tommy Hilfiger",
  VALENTINO: "Valentino",
  "VAN CLEEF & ARPELS": "Van Cleef & Arpels",
  VERSACE: "Versace",
  "VICTORIA'S SECRET": "Victoria's Secret",
  XERJOFF: "Xerjoff",
  YSL: "Yves Saint Laurent",
};

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanTitle(name) {
  return name
    .toLowerCase()
    .split(" ")
    .map((word) => {
      if (word.length === 0) return "";
      if (["type", "il", "if", "edp", "edt"].includes(word)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ")
    .replace(/\bType\b/g, "(Type)")
    .replace(/\(Type\)\s*\(Type\)/g, "(Type)")
    .trim();
}

const FEATURED_BEST_SELLERS_NAMES = [
  "AVENTIS CREED",
  "SAUVAGE",
  "BACARAT ROUGE",
  "9 PM AFNAN",
  "HAWAS RASASI",
  "BLEU DE CHANNEL",
  "OMBRE NOMADE",
  "KHAMRAH",
  "OUD WOOD",
  "BLACK AFGANO",
  "INTERLUDE",
  "SILK MUSK",
  "BIN SHAIKH",
  "JANAB",
  "ZARAR",
  "INVICTUS",
];

async function seed() {
  console.log("Starting Wholesale Perfume Catalog Seeding...");
  console.log(`Total PDF records to process: ${rawPdfProducts.length}`);

  // 1. Categories Upsert
  console.log("\n--- Step 1: Upserting Categories ---");
  const categoryMap = {};

  for (const catDef of CATEGORY_DEFINITIONS) {
    const category = await prisma.category.upsert({
      where: { slug: catDef.slug },
      update: {
        name: catDef.name,
        description: catDef.description,
        image: catDef.image,
        featured: catDef.featured,
        sortOrder: catDef.sortOrder,
        isActive: true,
      },
      create: {
        name: catDef.name,
        slug: catDef.slug,
        description: catDef.description,
        image: catDef.image,
        featured: catDef.featured,
        sortOrder: catDef.sortOrder,
        isActive: true,
      },
    });
    categoryMap[catDef.key] = category;
    console.log(`Category: ${category.name} (${category.slug}) -> ID: ${category.id}`);
  }

  // 2. Brands Upsert
  console.log("\n--- Step 2: Verifying Brands ---");
  const existingBrandsList = await prisma.brand.findMany();
  const existingBrandSlugMap = new Map(existingBrandsList.map((b) => [b.slug, b]));

  const distinctRawBrands = [...new Set(rawPdfProducts.map((p) => p.brand))];
  const brandMap = {};

  for (const rawBrand of distinctRawBrands) {
    const brandDisplayName = BRAND_NAME_MAP[rawBrand] || cleanTitle(rawBrand);
    let brandSlug = slugify(rawBrand);
    if (!brandSlug) brandSlug = "brand-" + Math.floor(Math.random() * 1000);

    let brandRecord = existingBrandSlugMap.get(brandSlug);

    if (brandRecord) {
      if (brandRecord.name !== brandDisplayName) {
        brandRecord = await prisma.brand.update({
          where: { id: brandRecord.id },
          data: {
            name: brandDisplayName,
            isActive: true,
            seoTitle: `Wholesale ${brandDisplayName} Fragrance Compounds & Oils in Pakistan`,
            seoDescription: `Buy authentic wholesale ${brandDisplayName} fragrance oils, impressions, and concentrates in Karachi, Pakistan. Grade A wholesale compounds.`,
          },
        });
        existingBrandSlugMap.set(brandSlug, brandRecord);
      }
    } else {
      brandRecord = await prisma.brand.create({
        data: {
          name: brandDisplayName,
          slug: brandSlug,
          description: `Wholesale imported fragrance oils, concentrates, and impressions inspired by ${brandDisplayName}. Grade A uncut compounds supplied directly from Bottle Gali, Karachi.`,
          isActive: true,
          featured: [
            "Creed",
            "Dior",
            "Chanel",
            "Tom Ford",
            "Rasasi",
            "Afnan",
            "Ahmed Al Maghribi",
            "Lattafa",
            "Louis Vuitton",
            "Xerjoff",
          ].includes(brandDisplayName),
          seoTitle: `Wholesale ${brandDisplayName} Fragrance Compounds & Oils in Pakistan`,
          seoDescription: `Buy authentic wholesale ${brandDisplayName} fragrance oils, impressions, and concentrates in Karachi, Pakistan. Grade A wholesale compounds.`,
        },
      });
      existingBrandSlugMap.set(brandSlug, brandRecord);
    }

    brandMap[rawBrand] = brandRecord;
  }
  console.log(`Successfully verified ${Object.keys(brandMap).length} brands.`);

  // 3. Products Upsert with Synchronous Slug Precomputation
  console.log("\n--- Step 3: Upserting 500 Wholesale Products ---");
  const existingProductsList = await prisma.product.findMany({
    select: { id: true, slug: true, sku: true, brandId: true },
  });
  const existingProductSlugMap = new Map(existingProductsList.map((p) => [p.slug, p]));
  const existingProductSkuBrandMap = new Map(
    existingProductsList.map((p) => [`${p.sku}-${p.brandId}`, p])
  );

  const slugSet = new Set(existingProductsList.map((p) => p.slug));

  // Precompute unique slugs for all items deterministically
  for (const item of rawPdfProducts) {
    const brandRecord = brandMap[item.brand];
    const existing =
      existingProductSkuBrandMap.get(`${item.code}-${brandRecord?.id}`) ||
      existingProductSlugMap.get(slugify(`${item.brand} ${item.name} ${item.code}`));

    if (existing) {
      item.computedSlug = existing.slug;
      slugSet.add(existing.slug);
    } else {
      const baseSlug = slugify(`${item.brand} ${item.name} ${item.code}`);
      let finalSlug = baseSlug;
      if (slugSet.has(finalSlug)) {
        finalSlug = `${baseSlug}-${item.sr}`;
      }
      slugSet.add(finalSlug);
      item.computedSlug = finalSlug;
    }
  }

  const existingImageProductIds = new Set(
    (await prisma.productImage.findMany({ select: { productId: true } })).map(
      (img) => img.productId
    )
  );

  let insertedCount = 0;
  let updatedCount = 0;
  const BATCH_SIZE = 15;

  for (let i = 0; i < rawPdfProducts.length; i += BATCH_SIZE) {
    const batch = rawPdfProducts.slice(i, i + BATCH_SIZE);

    await Promise.all(
      batch.map(async (item) => {
        const categoryRecord = categoryMap[item.category] || categoryMap["Oriental"];
        const brandRecord = brandMap[item.brand];

        // Parse price and unit of measure
        const rawPriceParts = (item.pack || "").split("/");
        const numericPrice =
          Number((rawPriceParts[0] || "").replace(/,/g, "").trim()) || 0;
        const unit = (rawPriceParts[1] || "").trim() || "Kg";

        // Clean product title
        const formattedTitle = cleanTitle(item.name);
        const finalSlug = item.computedSlug;

        // Check if featured or best seller
        const isFeaturedOrBest = FEATURED_BEST_SELLERS_NAMES.some((fav) =>
          item.name.toUpperCase().includes(fav)
        );

        // Short Description
        const shortDescription = item.urdu
          ? `Urdu: ${item.urdu} | Compound House: ${item.company} | Wholesale Pack: ${item.pack}`
          : `Compound House: ${item.company} | Wholesale Pack: ${item.pack}`;

        // Detailed Markdown Description
        const description = `### Wholesale Fragrance Specification
**${formattedTitle}** is a premium wholesale concentrated perfume compound / oil inspired by **${brandRecord?.name || item.brand}**. Supplied directly to perfume artisans, attar houses, and fragrance retailers across Pakistan.

- **Product Code / SKU:** \`${item.code}\`
- **Fragrance Compound House:** **${item.company}**
- **Catalog Category:** ${categoryRecord.name}
${item.urdu ? `- **Urdu Reference Name:** ${item.urdu}\n` : ""}- **Wholesale Packing & Price:** PKR ${numericPrice.toLocaleString()} per ${unit}
- **Grade & Quality:** 100% Pure Concentrated Oil (Uncut Wholesale Compound)
- **Primary Applications:** Extrait de Parfum crafting, spray compounding, attar roll-ons, and luxury cosmetics.
- **Supply Location:** Direct dispatch from Bottle Gali, Saddar, Karachi with nationwide cash on delivery and bank transfer.`;

        const seoTitle = `${formattedTitle} Wholesale Fragrance Oil (${item.pack}) | Karachi Pakistan`;
        const seoDescription = `Buy wholesale ${formattedTitle} (${brandRecord?.name} impression) fragrance oil compound by ${item.company} at PKR ${numericPrice.toLocaleString()} per ${unit}. Uncut grade A perfume oil in Karachi, Pakistan.`;

        const isDraft = Boolean(item.isDraft || numericPrice <= 0);

        // Match existing product
        const existingProd =
          existingProductSlugMap.get(finalSlug) ||
          existingProductSkuBrandMap.get(`${item.code}-${brandRecord?.id}`);

        let savedProduct;
        if (existingProd) {
          savedProduct = await prisma.product.update({
            where: { id: existingProd.id },
            data: {
              name: formattedTitle,
              sku: item.code,
              shortDescription,
              description,
              categoryId: categoryRecord.id,
              brandId: brandRecord?.id || null,
              status: isDraft ? "DRAFT" : "PUBLISHED",
              featured: isFeaturedOrBest,
              isBestSeller: isFeaturedOrBest,
              basePrice: numericPrice,
              compareAtPrice: null, // Strictly wholesale per user instructions
              stock: 50,
              lowStockThreshold: 5,
              minimumQuantity: 1,
              quantityIncrement: 1,
              unitOfMeasure: unit,
              allowCustomQuantity: true,
              isActive: !isDraft,
              seoTitle,
              seoDescription,
            },
          });
          updatedCount++;
        } else {
          savedProduct = await prisma.product.create({
            data: {
              name: formattedTitle,
              slug: finalSlug,
              sku: item.code,
              shortDescription,
              description,
              categoryId: categoryRecord.id,
              brandId: brandRecord?.id || null,
              status: isDraft ? "DRAFT" : "PUBLISHED",
              featured: isFeaturedOrBest,
              isBestSeller: isFeaturedOrBest,
              basePrice: numericPrice,
              compareAtPrice: null,
              stock: 50,
              lowStockThreshold: 5,
              minimumQuantity: 1,
              quantityIncrement: 1,
              unitOfMeasure: unit,
              allowCustomQuantity: true,
              isActive: !isDraft,
              seoTitle,
              seoDescription,
            },
          });
          existingProductSlugMap.set(finalSlug, savedProduct);
          existingProductSkuBrandMap.set(`${item.code}-${brandRecord?.id}`, savedProduct);
          insertedCount++;
        }

        // Ensure primary image exists
        if (!existingImageProductIds.has(savedProduct.id)) {
          await prisma.productImage.create({
            data: {
              productId: savedProduct.id,
              url: DEFAULT_IMAGE_URL,
              altText: `${formattedTitle} - ${brandRecord?.name || "Wholesale"} Fragrance Oil`,
              isPrimary: true,
              sortOrder: 0,
            },
          });
          existingImageProductIds.add(savedProduct.id);
        }
      })
    );

    console.log(
      `Processed batch ${Math.min(i + BATCH_SIZE, rawPdfProducts.length)} / ${rawPdfProducts.length} (Inserted: ${insertedCount}, Updated: ${updatedCount})`
    );
  }

  console.log("\n=================================");
  console.log("Seeding Finished Successfully!");
  console.log(`New Products Inserted: ${insertedCount}`);
  console.log(`Products Updated: ${updatedCount}`);
  console.log("=================================\n");

  const totalProds = await prisma.product.count();
  const totalCats = await prisma.category.count();
  const totalBrands = await prisma.brand.count();
  const totalImages = await prisma.productImage.count();

  console.log(`Total Database Summary:`);
  console.log(`- Products: ${totalProds}`);
  console.log(`- Categories: ${totalCats}`);
  console.log(`- Brands: ${totalBrands}`);
  console.log(`- Product Images: ${totalImages}`);
}

seed()
  .catch((err) => {
    console.error("Seeding Error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
