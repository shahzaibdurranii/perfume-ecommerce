import prisma from "../lib/prisma.js";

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
  console.log("Loading all categories...");
  const categories = await prisma.category.findMany();
  const catMap = new Map(categories.map((c) => [c.slug, c.id]));

  console.log("Category Map:", Object.fromEntries(catMap));

  const frenchCatId = catMap.get("french-designer-impressions");
  const orientalCatId = catMap.get("oriental-perfume-oils");
  const bakhoorCatId = catMap.get("bakhoors-incense");
  const packagingCatId = catMap.get("packaging-bottles");
  const specialCatId = catMap.get("specialities-compounds");

  if (!frenchCatId || !orientalCatId || !bakhoorCatId || !packagingCatId) {
    throw new Error("Missing required categories!");
  }

  const products = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      unitOfMeasure: true,
      shortDescription: true,
      description: true,
      categoryId: true,
      brand: { select: { name: true, slug: true } },
    },
  });

  console.log(`Loaded ${products.length} products. Classifying and updating...`);

  let updatedCount = 0;
  const updates = [];

  for (const p of products) {
    const u = (p.unitOfMeasure || "").trim().toLowerCase();
    const n = (p.name || "").toUpperCase();
    const bUpper = (p.brand?.name || "").toUpperCase();

    let targetCatId = orientalCatId;

    if (
      u === "pcs" ||
      bUpper === "PACKAGING" ||
      bUpper === "LUXURY PACKAGING HOUSE" ||
      n.includes("PACKING") ||
      (n.includes("BOTTLE") && u !== "kg")
    ) {
      targetCatId = packagingCatId;
    } else if (u === "box" || bUpper === "INCENSE" || n.includes("INCENSE STICKS")) {
      targetCatId = bakhoorCatId;
    } else if (
      n.includes("BAKHOOR") ||
      n.includes("DAKHOON") ||
      n.includes("ZOYA") ||
      n.includes("LAHAB")
    ) {
      targetCatId = bakhoorCatId;
    } else if (WESTERN_DESIGNER_BRANDS.has(bUpper)) {
      targetCatId = frenchCatId;
    } else if (p.shortDescription && p.shortDescription.toLowerCase().includes("french impression")) {
      targetCatId = frenchCatId;
    } else if (p.description && p.description.includes("French designer impression")) {
      targetCatId = frenchCatId;
    } else {
      targetCatId = orientalCatId;
    }

    if (p.categoryId !== targetCatId) {
      updates.push({ id: p.id, categoryId: targetCatId });
    }
  }

  console.log(`Found ${updates.length} products that need category reassignment.`);

  // Update in small chunks of 15
  const CHUNK_SIZE = 15;
  for (let i = 0; i < updates.length; i += CHUNK_SIZE) {
    const chunk = updates.slice(i, i + CHUNK_SIZE);
    await Promise.all(
      chunk.map((item) =>
        prisma.product.update({
          where: { id: item.id },
          data: { categoryId: item.categoryId },
        })
      )
    );
    updatedCount += chunk.length;
    console.log(`Updated ${updatedCount} / ${updates.length} products...`);
  }

  console.log("\n==========================================");
  console.log(`Reassigned ${updatedCount} products successfully!`);
  console.log("==========================================\n");

  const finalCounts = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { sortOrder: "asc" },
  });

  console.log("Final Products per Category:");
  finalCounts.forEach((c) => {
    console.log(`- ${c.name} (${c.slug}): ${c._count.products} products`);
  });
}

main()
  .catch((err) => {
    console.error("Error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
