import prisma from "../lib/prisma.js";

const CATEGORY_SEO_DATA = {
  "french-designer-impressions": {
    name: "French Designer Impressions",
    seoTitle: "Wholesale French Designer Perfume Oils in Pakistan | Bottle Gali Karachi",
    seoDescription:
      "Buy wholesale concentrated French designer impression perfume oils in Pakistan. Uncut Grade A fragrance compounds imported from European houses at wholesale rates.",
    description:
      "Explore our comprehensive wholesale collection of concentrated French designer impression perfume oils. Compounded by premier European fragrance houses including Givaudan, Seluz, and Firmenich, these uncut oils offer high-projection Extrait de Parfum blending bases for perfume artisans and boutique fragrance brands across Pakistan.",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/category-images/1790315418722-images2.jpg",
    featured: true,
    sortOrder: 1,
  },
  "oriental-perfume-oils": {
    name: "Oriental Perfume Oils",
    seoTitle: "Wholesale Oriental Perfume Oils and Attars in Karachi Pakistan",
    seoDescription:
      "Authentic wholesale oriental perfume oils and 100% alcohol-free traditional attars in Pakistan. Pure uncut compounds supplied directly from Saddar Karachi.",
    description:
      "Immerse in the timeless heritage of traditional Eastern perfumery with our uncut oriental perfume oils and pure attars. Featuring authentic Cambodian and Dehn Al Oudh notes, amber resins, Taif rose, and musk isolates, these alcohol-free concentrates are crafted for daily wear, prayer gatherings, and luxury blending.",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/category-images/1790315814281-luxury-perfume-logo-design-con.avif",
    featured: true,
    sortOrder: 2,
  },
  "bakhoors-incense": {
    name: "Bakhoors & Incense",
    seoTitle: "Wholesale Arabian Bakhoor, Dukhun and Incense in Pakistan",
    seoDescription:
      "Wholesale Arabian bakhoor chips, aromatic burning tablets, and luxury home incense in Pakistan. Long-lasting oriental fragrances supplied from Bottle Gali Karachi.",
    description:
      "Discover our curated wholesale selection of authentic Arabian bakhoor, aromatic wood chips, scented tablets, and perfumed incense sticks. Engineered with heat-resistant fragrance fixatives, our bakhoor products release thick, luxurious smoke that scents living spaces, majlis seating, and clothes with lasting elegance.",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/product-images/1791627894341-premium-perfumes.JPG",
    featured: true,
    sortOrder: 3,
  },
  "packaging-bottles": {
    name: "Packaging & Glass Bottles",
    seoTitle: "Wholesale Empty Perfume Bottles and Packaging in Karachi Pakistan",
    seoDescription:
      "Direct wholesale supplier of empty luxury glass perfume bottles, precision sprayers, crystal tola bottles, and packaging boxes in Bottle Gali Saddar Karachi.",
    description:
      "Turnkey wholesale packaging solutions for fragrance brands, attar shops, and artisanal perfumers. Sourced directly from Bottle Gali, our inventory includes high-clarity flint glass bottles, crimpless fine-mist atomizers, evaporation-proof caps, and luxury presentation boxes.",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/product-images/1791627894341-premium-perfumes.JPG",
    featured: true,
    sortOrder: 4,
  },
  "specialities-compounds": {
    name: "Specialities & Pure Compounds",
    seoTitle: "Wholesale Specialty Fragrance Compounds and Bases in Pakistan",
    seoDescription:
      "High-purity specialty aroma compounds, isolates, and master perfumer bases at wholesale rates in Pakistan. Direct supply from Karachi wholesale market.",
    description:
      "Specialized perfumery raw materials, aroma isolates, and proprietary compounding bases developed for fragrance chemists, perfume artisans, and custom scent formulators.",
    image:
      "https://ongeqvppdbxrdysqlvaf.supabase.co/storage/v1/object/public/product-images/1791627894341-premium-perfumes.JPG",
    featured: false,
    sortOrder: 5,
  },
};

const WESTERN_DESIGNER_BRANDS = new Set([
  "CHANEL",
  "DIOR",
  "CREED",
  "TOM FORD",
  "YSL",
  "GUCCI",
  "GIORGIO ARMANI",
  "VERSACE",
  "PACO RABANNE",
  "BVLGARI",
  "LOUIS VUITTON",
  "BURBERRY",
  "CALVIN KLEIN",
  "CAROLINA HERRERA",
  "DOLCE GABBANA",
  "DUNHILL",
  "HUGO BOSS",
  "MONT BLANC",
  "XERJOFF",
  "PARFUMS DE MARLY",
  "MFK",
  "BYREDO",
  "LE LABO",
  "KILIAN",
  "INITIO",
  "ROJA DOVE",
  "AZZARO",
  "DAVIDOFF",
  "ISSEY MIYAKE",
  "LACOSTE",
  "LANCOME",
  "PRADA",
  "VALENTINO",
  "VAN CLEEF & ARPELS",
  "VICTORIA'S SECRET",
  "JPG",
  "MARC ANTOINE BARROIS",
  "MAISON CRIVELLI",
  "ORTO PARISI",
  "NISHANE",
  "NASOMATTO",
  "FREDERIC MALLE",
  "CLIVE CHRISTIAN",
  "FRAGRANCE DU BOIS",
  "ESCENTRIC MOLECULES",
  "THIERRY MUGLER",
  "THOMAS KOSMALA",
  "TIZIANA TERENZI",
  "REMY LATOUR",
  "REMY MARQUIS",
  "REVLON",
  "ROGER & GALLET",
  "JOOP!",
  "JACQUES BOGART",
  "DKNY",
  "CHOPARD",
  "FERRARI",
  "FENDI",
  "ESTEE LAUDER",
  "EX NIHILO",
  "ESSENTIAL PARFUMS",
  "ORMONDE JAYNE",
  "SOSPIRO",
  "STEPHANE HUMBERT LUCAS 777",
  "BILLIE EILISH",
  "CHRISTIANO RONALDO",
  "DAVID BECKHAM",
  "JEREMY FRAGRANCE",
  "GUY LAROCHE",
  "KAJAL",
  "KAYALI",
]);

async function main() {
  console.log("=== STEP 1: Updating Categories SEO & Descriptions ===");

  const categoryMap = {}; // slug -> category record

  for (const [slug, data] of Object.entries(CATEGORY_SEO_DATA)) {
    const updatedCat = await prisma.category.upsert({
      where: { slug },
      update: {
        name: data.name,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        description: data.description,
        image: data.image,
        featured: data.featured,
        sortOrder: data.sortOrder,
        isActive: true,
      },
      create: {
        name: data.name,
        slug,
        seoTitle: data.seoTitle,
        seoDescription: data.seoDescription,
        description: data.description,
        image: data.image,
        featured: data.featured,
        sortOrder: data.sortOrder,
        isActive: true,
      },
    });

    categoryMap[slug] = updatedCat;
    console.log(`Updated Category: ${updatedCat.name} (${updatedCat.slug})`);
  }

  console.log("\n=== STEP 2: Optimizing SEO & Descriptions for All Brands ===");

  const allBrands = await prisma.brand.findMany();
  console.log(`Processing ${allBrands.length} brands...`);

  for (const b of allBrands) {
    const brandUpper = b.name.toUpperCase();
    let seoTitle = "";
    let seoDesc = "";
    let desc = "";

    if (b.slug === "packaging" || brandUpper.includes("PACKAGING")) {
      seoTitle = `Wholesale Perfume Bottles & Packaging in Karachi Pakistan`;
      seoDesc = `High-clarity luxury glass perfume bottles, sprayers, and packaging boxes supplied at wholesale rates from Bottle Gali Saddar.`;
      desc = `Turnkey wholesale packaging solutions for fragrance brands, attar shops, and artisanal perfumers. Sourced directly from Bottle Gali, Karachi.`;
    } else if (b.slug === "incense" || brandUpper.includes("INCENSE")) {
      seoTitle = `Wholesale Arabian Incense & Sticks in Pakistan - Karachi`;
      seoDesc = `Buy wholesale aromatic incense sticks and burning bukhoor in Pakistan. Slow-burning perfumed incense supplied from Bottle Gali Karachi.`;
      desc = `Premium hand-dipped aromatic incense sticks and oriental burning blends packaged in wholesale display boxes for retail shops and distributors.`;
    } else if (WESTERN_DESIGNER_BRANDS.has(brandUpper) || WESTERN_DESIGNER_BRANDS.has(b.slug.toUpperCase())) {
      seoTitle = `Wholesale ${b.name} Impression Perfume Oils in Pakistan - Karachi`;
      seoDesc = `Buy wholesale concentrated perfume oils inspired by ${b.name} in Pakistan. Uncut grade A French impression compounds supplied from Bottle Gali Karachi.`;
      desc = `Explore our wholesale catalog of master-grade concentrated perfume oils inspired by ${b.name}. Compounded by European fragrance houses for long-lasting Extrait de Parfum blending and attar bottling.`;
    } else if (["J.", "MEDORA", "FOGG"].includes(brandUpper)) {
      seoTitle = `Wholesale ${b.name} Impression Perfume Oils in Karachi Pakistan`;
      seoDesc = `Wholesale concentrated perfume oils inspired by ${b.name} fragrances. Long-lasting uncut oils supplied from Bottle Gali Karachi.`;
      desc = `Popular concentrated perfume oil impressions inspired by ${b.name}. High-tenacity fragrance compounds formulated for commercial perfume blenders.`;
    } else {
      // Oriental & Middle Eastern Brands
      seoTitle = `Wholesale ${b.name} Attar & Perfume Oils in Karachi Pakistan`;
      seoDesc = `Authentic wholesale ${b.name} concentrated perfume oils and attars in Pakistan. 100% alcohol-free uncut compounds supplied from Saddar Karachi.`;
      desc = `Discover our wholesale collection of concentrated oriental perfume oils and impressions inspired by ${b.name}. Authentic Middle Eastern scents crafted for attar merchants and luxury perfumery.`;
    }

    await prisma.brand.update({
      where: { id: b.id },
      data: {
        seoTitle,
        seoDescription: seoDesc,
        description: desc,
        isActive: true,
      },
    });
  }

  console.log(`Successfully updated SEO for all ${allBrands.length} brands.`);

  console.log("\n=== STEP 3: Accurately Assigning Products to True Categories ===");

  const allProducts = await prisma.product.findMany({
    include: { brand: true },
  });

  console.log(`Evaluating and assigning ${allProducts.length} products to their true categories...`);

  let frenchCount = 0;
  let orientalCount = 0;
  let bakhoorCount = 0;
  let packagingCount = 0;
  let specialityCount = 0;
  let updatedCount = 0;

  for (const p of allProducts) {
    const u = (p.unitOfMeasure || "").trim().toLowerCase();
    const n = (p.name || "").toUpperCase();
    const bUpper = (p.brand?.name || "").toUpperCase();

    let targetCategorySlug = "oriental-perfume-oils";

    if (
      u === "pcs" ||
      bUpper === "PACKAGING" ||
      bUpper === "LUXURY PACKAGING HOUSE" ||
      n.includes("PACKING") ||
      (n.includes("BOTTLE") && u !== "kg")
    ) {
      targetCategorySlug = "packaging-bottles";
      packagingCount++;
    } else if (u === "box" || bUpper === "INCENSE" || n.includes("INCENSE STICKS")) {
      targetCategorySlug = "bakhoors-incense";
      bakhoorCount++;
    } else if (
      n.includes("BAKHOOR") ||
      n.includes("DAKHOON") ||
      n.includes("ZOYA") ||
      n.includes("LAHAB")
    ) {
      targetCategorySlug = "bakhoors-incense";
      bakhoorCount++;
    } else if (WESTERN_DESIGNER_BRANDS.has(bUpper)) {
      targetCategorySlug = "french-designer-impressions";
      frenchCount++;
    } else if (p.shortDescription && p.shortDescription.toLowerCase().includes("french impression")) {
      targetCategorySlug = "french-designer-impressions";
      frenchCount++;
    } else if (p.description && p.description.includes("French designer impression")) {
      targetCategorySlug = "french-designer-impressions";
      frenchCount++;
    } else {
      targetCategorySlug = "oriental-perfume-oils";
      orientalCount++;
    }

    const targetCat = categoryMap[targetCategorySlug];
    if (targetCat && p.categoryId !== targetCat.id) {
      await prisma.product.update({
        where: { id: p.id },
        data: { categoryId: targetCat.id },
      });
      updatedCount++;
    }
  }

  console.log("\n========================================");
  console.log("Category Reassignment Complete!");
  console.log(`- Products Updated to True Category: ${updatedCount}`);
  console.log(`- French Designer Impressions: ${frenchCount}`);
  console.log(`- Oriental Perfume Oils: ${orientalCount}`);
  console.log(`- Bakhoors & Incense: ${bakhoorCount}`);
  console.log(`- Packaging & Glass Bottles: ${packagingCount}`);
  console.log(`- Specialities & Pure Compounds: ${specialityCount}`);
  console.log("========================================\n");

  const finalCats = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { sortOrder: "asc" },
  });

  console.log("Final Categories in Database:");
  finalCats.forEach((c) => {
    console.log(`- [${c.sortOrder}] ${c.name} (${c.slug}): ${c._count.products} products`);
    console.log(`    SEO Title: ${c.seoTitle}`);
    console.log(`    SEO Desc:  ${c.seoDescription}`);
  });
}

main()
  .catch((err) => {
    console.error("Error in optimization script:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
