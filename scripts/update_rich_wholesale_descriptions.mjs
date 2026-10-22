import prisma from "../lib/prisma.js";

const BRAND_NAME_MAP = {
  AFNAN: "Afnan",
  "AHMED AL MAGHRIBI": "Ahmed Al Maghribi",
  AJMAL: "Ajmal",
  "AL EMARATIYA": "Al Emaratiya",
  "AL REHAB": "Al Rehab",
  "ALEZZ OUD": "Alezz Oud",
  AMOUAGE: "Amouage",
  "ARABIAN OUD": "Arabian Oud",
  ARABIC: "Arabic Attar House",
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
  INCENSE: "Incense Specialties",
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
  PACKAGING: "Luxury Packaging House",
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

function formatCleanName(rawName) {
  let name = rawName
    .replace(/\s*\(?\b(?:TYPE|IL|IF)\b\)?\s*/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Convert to title case nicely
  return name
    .toLowerCase()
    .split(" ")
    .map((w) => {
      if (w.length === 0) return "";
      if (["edp", "edt", "parfum", "cologne", "elixir"].includes(w)) {
        return w.charAt(0).toUpperCase() + w.slice(1);
      }
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ")
    .trim();
}

function classifyProduct(p, brandUpper) {
  const u = (p.unitOfMeasure || "").trim().toLowerCase();
  const n = (p.name || "").toUpperCase();
  const b = brandUpper;

  if (
    u === "pcs" ||
    b === "PACKAGING" ||
    n.includes("PACKING") ||
    (n.includes("BOTTLE") && u !== "kg")
  ) {
    return "PACKAGING";
  }
  if (u === "box" || b === "INCENSE" || n.includes("INCENSE STICKS")) {
    return "INCENSE_BOX";
  }
  if (u === "3gm") {
    return "PRECIOUS_TOLA";
  }
  if (
    n.includes("BAKHOOR") ||
    n.includes("DAKHOON") ||
    n.includes("ZOYA") ||
    n.includes("LAHAB")
  ) {
    return "BAKHOOR_COMPOUND";
  }
  if (
    p.category?.name?.toLowerCase().includes("french") ||
    WESTERN_DESIGNER_BRANDS.has(b)
  ) {
    return "FRENCH_OIL";
  }
  return "ORIENTAL_OIL";
}

function formatUnitInWords(unit) {
  const u = (unit || "Kg").trim().toLowerCase();
  if (u === "kg") return "kilogram";
  if (u === "box") return "box";
  if (u === "pcs") return "piece";
  if (u === "3gm") return "3-gram tola";
  return unit;
}

function extractUrduFromRaw(shortDesc, desc) {
  const match = (shortDesc || "").match(/Urdu:\s*([^\s|]+(?:\s+[^\s|]+)*)/);
  if (match && match[1] && match[1].trim() && match[1] !== "undefined") {
    return match[1].trim();
  }
  const matchDesc = (desc || "").match(/Urdu Reference Name:\s*([^\n\r]+)/);
  if (matchDesc && matchDesc[1] && matchDesc[1].trim()) {
    return matchDesc[1].trim();
  }
  return null;
}

function extractCompanyFromRaw(shortDesc, desc) {
  const match = (shortDesc || "").match(/Compound House:\s*([^\s|]+(?:\s+[^\s|]+)*)/);
  if (match && match[1] && match[1].trim()) {
    return match[1].trim();
  }
  const matchHouse = (desc || "").match(/Fragrance Compound House:\s*\*+([^*\n]+)\*+/);
  if (matchHouse && matchHouse[1] && matchHouse[1].trim()) {
    return matchHouse[1].trim();
  }
  return "European Fragrance Compound House";
}

function buildRichContent(product, brandRecord, categoryRecord) {
  const brandName = brandRecord?.name || "Premium Fragrance";
  const brandUpper = (brandRecord?.name || "").toUpperCase();
  const categoryName = categoryRecord?.name || "Wholesale Perfume Oils";
  const rawPrice = Number(product.basePrice) || 0;
  const unitOfMeasure = product.unitOfMeasure || "Kg";
  const unitWord = formatUnitInWords(unitOfMeasure);
  const code = product.sku || product.id.slice(-6).toUpperCase();

  const urdu = extractUrduFromRaw(product.shortDescription, product.description);
  const company = extractCompanyFromRaw(product.shortDescription, product.description);

  const cleanName = formatCleanName(product.name);
  const type = classifyProduct(product, brandUpper);

  const urduParenthesis = urdu ? ` (اردو نام: ${urdu})` : "";
  const urduSpecLine = urdu ? `<li><strong>Urdu Reference:</strong> ${urdu}</li>` : "";
  const priceDisplay = `PKR ${rawPrice.toLocaleString()} per ${unitWord}`;

  let shortDescription = "";
  let seoTitle = "";
  let seoDescription = "";
  let fullHtmlDescription = "";

  if (type === "FRENCH_OIL") {
    seoTitle = `${cleanName} Impression Concentrated Perfume Oil Wholesale in Pakistan`;
    seoDescription = `Buy wholesale ${cleanName} concentrated perfume oil inspired by ${brandName}. Grade A uncut French impression compound by ${company} in Karachi Pakistan.`;
    shortDescription = `Premium concentrated perfume oil inspired by ${brandName}${urduParenthesis}. Pure uncut fragrance compound manufactured by ${company} and supplied at ${priceDisplay} from Bottle Gali Karachi for perfume blenders and attar shops.`;

    fullHtmlDescription = `
<div class="space-y-6 text-gray-800">
  <div class="bg-[#faf8f5] border-l-4 border-[#1f3c2a] p-4 rounded-r-md shadow-2xs">
    <p class="text-sm font-medium text-gray-800 leading-relaxed m-0">
      <strong>${cleanName}</strong> is a master-grade concentrated French designer impression perfume oil inspired by the celebrated profile of <strong>${brandName}</strong>. Compounded by European fragrance manufacturer <strong>${company}</strong>, this wholesale grade aromatic concentrate is supplied in 100% uncut form for fine fragrance blenders, attar houses, and luxury perfume brands throughout Pakistan.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Olfactory Architecture and Scent Progression</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      Crafted with precision to mirror the nuanced character of ${brandName}, this perfume compound opens with vivid and vibrant top accords, seamlessly transitioning into an opulent, well-rounded heart. The base reveals an enduring drydown anchored by tenacious woods, warm amber accords, clean musk, and complex balsamic fixatives that develop on the skin over 24 hours.
    </p>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Formulated with high molecular weight cosmetic aroma molecules, this concentrated oil exhibits remarkable thermal stability. It resists premature dryout and evaporation even in the warmest summer climates of Karachi, Lahore, and across Pakistan, maintaining consistent sillage, radiant diffusion, and distinctive character.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Formulation Guidelines and Perfumery Dilution</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-2">
      This concentrated compound provides professional perfume artisans with an ideal foundation for creating high-performance retail perfumes:
    </p>
    <ul class="text-xs text-gray-700 space-y-1.5 list-disc pl-5 mb-3">
      <li><strong>Extrait de Parfum Formulation:</strong> Blend between 25% and 30% oil concentration with cosmetic grade 96% perfumer's ethanol. Allow a maturation window of two to three weeks in a cool, dark setting for full scent development and rounded projection.</li>
      <li><strong>Eau de Parfum (EDP) Formulation:</strong> Blend between 18% and 22% oil concentration for a balanced everyday spray featuring bright projection and long-lasting sillage.</li>
      <li><strong>Alcohol-Free Attar Roll-Ons:</strong> Bottle directly in pure form into crystal tola bottles, or gently temper with cosmetic dipropylene glycol (DPG) to achieve your preferred skin spreadability.</li>
    </ul>
  </div>

  <div class="bg-white border border-gray-200 rounded-md p-4 shadow-2xs">
    <h3 class="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] mb-3">Commercial Wholesale Specifications</h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 list-none p-0 m-0">
      <li><strong>Catalog Code:</strong> ${code}</li>
      <li><strong>Fragrance Compound House:</strong> ${company}</li>
      <li><strong>Product Classification:</strong> ${categoryName}</li>
      <li><strong>Wholesale Supply:</strong> ${priceDisplay}</li>
      ${urduSpecLine}
      <li><strong>Purity Guarantee:</strong> 100% Uncut Pure Compound</li>
      <li><strong>Dispatch Location:</strong> Bottle Gali, Saddar, Karachi</li>
      <li><strong>Delivery Coverage:</strong> Nationwide Cash on Delivery across Pakistan</li>
    </ul>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Wholesale Supply from Bottle Gali, Karachi</h3>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Dispatched directly from the wholesale trading hub of Bottle Gali in Saddar, Karachi. Every wholesale batch of ${cleanName} is sealed in specialized aluminium containers to protect against UV degradation, air exposure, and transit shock, guaranteeing identical olfactory purity for your brand's customers.
    </p>
  </div>
</div>`.trim();
  } else if (type === "ORIENTAL_OIL") {
    seoTitle = `${cleanName} Pure Oriental Attar Oil Wholesale in Karachi Pakistan`;
    seoDescription = `Buy authentic wholesale ${cleanName} oriental perfume oil in Pakistan. 100% alcohol-free traditional attar compound supplied from Saddar Karachi at wholesale rates.`;
    shortDescription = `Authentic oriental concentrated perfume oil crafted in the traditional Middle Eastern style${urduParenthesis}. Alcohol-free pure attar compound supplied by ${company} at ${priceDisplay} from Karachi for attar artisans and retailers.`;

    fullHtmlDescription = `
<div class="space-y-6 text-gray-800">
  <div class="bg-[#faf8f5] border-l-4 border-[#1f3c2a] p-4 rounded-r-md shadow-2xs">
    <p class="text-sm font-medium text-gray-800 leading-relaxed m-0">
      <strong>${cleanName}</strong> is an authentic concentrated oriental perfume oil (Ittr) crafted in the traditional Middle Eastern tradition of fine perfumery. Formulated by <strong>${company}</strong>, this 100% alcohol-free pure attar compound is supplied in uncut wholesale batches for attar merchants, mosques, and oriental fragrance houses across Pakistan.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Traditional Oriental Notes and Skin Bloom</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      Characterized by deep notes of precious woods, warm amber resins, damask rose, and velvety musk, ${cleanName} develops intimately upon skin contact. As body heat warms the concentrated oil, it blooms into an enveloping, regal sillage that lingers gracefully on fabrics, jubbahs, prayer garments, and cotton shawls for days.
    </p>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Because it contains no volatile alcohol or chemical diluents, this oil provides a smooth, non-drying sensory experience suitable for sensitive skin. It represents the quintessential traditional attar aesthetic treasured throughout Karachi, Lahore, Rawalpindi, and Peshawar.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Application Guidelines and Mukhallat Compounding</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-2">
      This concentrated oriental compound offers versatile applications for wholesale fragrance businesses:
    </p>
    <ul class="text-xs text-gray-700 space-y-1.5 list-disc pl-5 mb-3">
      <li><strong>Direct Crystal Tola Dispensing:</strong> Bottle directly into 3ml, 6ml, and 12ml (1 tola) traditional crystal or roll-on bottles for immediate retail sale.</li>
      <li><strong>Bespoke Mukhallat Blends:</strong> Use as a rich base or heart note when blending bespoke oriental accords with Taif rose, white musk, and Cambodian oudh isolates.</li>
      <li><strong>Scented Beard Oils & Solid Balms:</strong> Compatible with cosmetic jojoba, argan, and beeswax bases for crafting luxury oriental grooming products.</li>
    </ul>
  </div>

  <div class="bg-white border border-gray-200 rounded-md p-4 shadow-2xs">
    <h3 class="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] mb-3">Commercial Wholesale Specifications</h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 list-none p-0 m-0">
      <li><strong>Catalog Code:</strong> ${code}</li>
      <li><strong>Compound Manufacturer:</strong> ${company}</li>
      <li><strong>Product Classification:</strong> ${categoryName}</li>
      <li><strong>Wholesale Supply:</strong> ${priceDisplay}</li>
      ${urduSpecLine}
      <li><strong>Purity Grade:</strong> 100% Alcohol-Free Pure Attar</li>
      <li><strong>Supply Origin:</strong> Bottle Gali, Saddar, Karachi</li>
      <li><strong>Nationwide Dispatch:</strong> Cash on Delivery across Pakistan</li>
    </ul>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Authentic Sourcing from Bottle Gali, Karachi</h3>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Sourced directly through trusted wholesale channels in Bottle Gali, Saddar, Karachi. Every wholesale batch undergoes rigorous sensory inspection to verify olfactory fidelity, density, and clarity, providing local perfume retailers with reliable wholesale value.
    </p>
  </div>
</div>`.trim();
  } else if (type === "BAKHOOR_COMPOUND") {
    seoTitle = `${cleanName} Arabian Bakhoor Fragrance Compound Wholesale in Pakistan`;
    seoDescription = `Wholesale ${cleanName} concentrated incense and bakhoor fragrance compound in Pakistan. Grade A oriental oil for scenting wood chips and home diffusers.`;
    shortDescription = `Concentrated Arabian bakhoor and home incense fragrance compound${urduParenthesis}. Formulated by ${company} for infusing luxury wood chips, burning tablets, and diffusers at ${priceDisplay}.`;

    fullHtmlDescription = `
<div class="space-y-6 text-gray-800">
  <div class="bg-[#faf8f5] border-l-4 border-[#1f3c2a] p-4 rounded-r-md shadow-2xs">
    <p class="text-sm font-medium text-gray-800 leading-relaxed m-0">
      <strong>${cleanName}</strong> is a high-potency wholesale fragrance compound formulated specifically for authentic Arabian bakhoor production and oriental home fragrance compounding. Manufactured by <strong>${company}</strong>, this uncut aromatic concentrate is supplied directly in wholesale kilogram batches for incense makers, bukhoor artisans, and perfume retailers throughout Pakistan.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Aromatic Profile and Scent Dynamics</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      ${cleanName} is engineered to release an opulent, warm, and comforting oriental fragrance when heated. Infused with rich notes of aged woods, warm amber resins, dark musk, and exotic spices, it imparts an authentic Middle Eastern ambience that lingers in interiors long after the embers fade.
    </p>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Unlike generic room scents, this concentrate features specialized high-boiling aromatic fixatives that resist harsh burning or bitter smoke. When warmed on glowing natural coconut charcoal or modern ceramic electric mabkhara burners, it produces clean, fragrant smoke that gently diffuses across living spaces, majlis seating, and curtains.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Artisanal Bakhoor Preparation and Usage Guide</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-2">
      This concentrated compound provides wholesale incense artisans with an ideal aromatic foundation for creating signature scented wood chips and burning tablets:
    </p>
    <ul class="text-xs text-gray-700 space-y-1.5 list-disc pl-5 mb-3">
      <li><strong>Wood Chip Infusion:</strong> Blend this compound with seasoned agarwood (oudh) shavings or natural sandalwood chips, allowing the wood to absorb the oils in a sealed curing container for seven to ten days.</li>
      <li><strong>Scented Tablets (Ma’amoul):</strong> Mix into pulverized fragrant wood powders alongside sugar syrup, amber paste, or natural gum binders before pressing into traditional tablet molds.</li>
      <li><strong>Oil Burners & Diffusers:</strong> Suitable for direct vaporizing in tea-light aroma diffusers or electric ultrasonic oil warmers for smoke-free ambient perfuming.</li>
    </ul>
  </div>

  <div class="bg-white border border-gray-200 rounded-md p-4 shadow-2xs">
    <h3 class="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] mb-3">Commercial Wholesale Specifications</h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 list-none p-0 m-0">
      <li><strong>Product Code / SKU:</strong> ${code}</li>
      <li><strong>Compound Manufacturer:</strong> ${company}</li>
      <li><strong>Catalog Classification:</strong> ${categoryName}</li>
      <li><strong>Wholesale Price:</strong> ${priceDisplay}</li>
      ${urduSpecLine}
      <li><strong>Purity Grade:</strong> 100% Concentrated Compound (Uncut)</li>
      <li><strong>Supply Origin:</strong> Bottle Gali, Saddar, Karachi</li>
      <li><strong>Nationwide Dispatch:</strong> Cash on Delivery across Pakistan</li>
    </ul>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Wholesale Sourcing from Bottle Gali, Karachi</h3>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Dispatched directly from the wholesale trading hub of Bottle Gali in Saddar, Karachi. Every wholesale batch of ${cleanName} is sealed in industrial aluminium or high-density fluorinated containers to ensure airtight transit, UV protection, and long-term scent stability for commercial perfume businesses across Pakistan.
    </p>
  </div>
</div>`.trim();
  } else if (type === "INCENSE_BOX") {
    seoTitle = `${cleanName} Wholesale Incense Sticks Box in Pakistan - Karachi`;
    seoDescription = `Buy wholesale ${cleanName} aromatic incense sticks in Pakistan. Slow-burning perfumed incense sticks supplied in bulk boxes from Bottle Gali Karachi.`;
    shortDescription = `Premium aromatic incense sticks packaged in wholesale display boxes${urduParenthesis}. Slow-burning perfumed incense supplied by ${company} at ${priceDisplay} from Bottle Gali Karachi.`;

    fullHtmlDescription = `
<div class="space-y-6 text-gray-800">
  <div class="bg-[#faf8f5] border-l-4 border-[#1f3c2a] p-4 rounded-r-md shadow-2xs">
    <p class="text-sm font-medium text-gray-800 leading-relaxed m-0">
      <strong>${cleanName}</strong> offers premium hand-dipped aromatic incense sticks packaged in complete commercial wholesale boxes. Supplied by <strong>${company}</strong>, these slow-burning incense sticks are crafted for retail shops, gift boutiques, spiritual centres, and home fragrance businesses across Pakistan.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Aromatic Formulation and Burning Quality</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      Each incense stick features a smooth natural bamboo core coated with pure aromatic charcoal and infused with concentrated fragrance oils. Formulated to burn steadily without acrid charcoal smells, it produces a tranquil, steady diffusion that refreshes stale air and leaves a welcoming aroma in living rooms, prayer halls, and storefronts.
    </p>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      With a consistent burn duration of 45 to 60 minutes per stick, these incense sticks offer dependable performance with minimal ash dispersion.
    </p>
  </div>

  <div class="bg-white border border-gray-200 rounded-md p-4 shadow-2xs">
    <h3 class="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] mb-3">Commercial Wholesale Specifications</h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 list-none p-0 m-0">
      <li><strong>Product Code / SKU:</strong> ${code}</li>
      <li><strong>Manufacturer:</strong> ${company}</li>
      <li><strong>Wholesale Packaging:</strong> Full Display Box</li>
      <li><strong>Wholesale Price:</strong> ${priceDisplay}</li>
      ${urduSpecLine}
      <li><strong>Burn Time:</strong> 45–60 Minutes per stick</li>
      <li><strong>Supply Origin:</strong> Bottle Gali, Saddar, Karachi</li>
      <li><strong>Nationwide Dispatch:</strong> Cash on Delivery across Pakistan</li>
    </ul>
  </div>
</div>`.trim();
  } else if (type === "PACKAGING") {
    seoTitle = `${cleanName} Wholesale Perfume Bottles and Packaging Karachi`;
    seoDescription = `Wholesale ${cleanName} luxury glass perfume bottles and packaging accessories for fragrance brands in Pakistan. Direct supply from Bottle Gali Saddar.`;
    shortDescription = `Wholesale luxury perfume packaging${urduParenthesis}. High-clarity cosmetic glass presentation packaging supplied by ${company} at ${priceDisplay} from Bottle Gali Karachi.`;

    fullHtmlDescription = `
<div class="space-y-6 text-gray-800">
  <div class="bg-[#faf8f5] border-l-4 border-[#1f3c2a] p-4 rounded-r-md shadow-2xs">
    <p class="text-sm font-medium text-gray-800 leading-relaxed m-0">
      <strong>${cleanName}</strong> represents commercial-grade luxury perfume presentation packaging engineered for independent perfume houses and retail fragrance brands. Sourced through <strong>${company}</strong>, this packaging solution is supplied in wholesale quantities from Bottle Gali, Saddar, Karachi.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Build Quality and Material Standards</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      Manufactured from high-clarity, heavy-base cosmetic flint glass, this bottle ensures excellent chemical resistance against ethanol, perfume oils, and aromatic solvents. The accompanying precision atomizer delivers an ultra-fine, wide-angle mist that distributes fragrance evenly without dripping or sputtering.
    </p>
    <p class="text-sm text-gray-700 leading-relaxed m-0">
      Fitted with an evaporation-resistant seal, this packaging prevents alcohol loss and fragrance oxidation during long-term warehouse storage and retail display.
    </p>
  </div>

  <div class="bg-white border border-gray-200 rounded-md p-4 shadow-2xs">
    <h3 class="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] mb-3">Commercial Wholesale Specifications</h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 list-none p-0 m-0">
      <li><strong>Product Code / SKU:</strong> ${code}</li>
      <li><strong>Distributor:</strong> ${company}</li>
      <li><strong>Product Category:</strong> ${categoryName}</li>
      <li><strong>Wholesale Price:</strong> ${priceDisplay}</li>
      ${urduSpecLine}
      <li><strong>Material:</strong> Heavy-gauge Cosmetic Glass</li>
      <li><strong>Supply Origin:</strong> Bottle Gali, Saddar, Karachi</li>
      <li><strong>Nationwide Dispatch:</strong> Cash on Delivery across Pakistan</li>
    </ul>
  </div>
</div>`.trim();
  } else {
    // PRECIOUS_TOLA
    seoTitle = `${cleanName} Pure Concentrated Attar Oil 3-Gram Tola Wholesale Pakistan`;
    seoDescription = `Wholesale ${cleanName} pure concentrated attar oil in 3-gram tola measures. Rare uncut oriental fragrance oil supplied from Saddar Karachi.`;
    shortDescription = `Rare artisanal concentrated attar oil supplied in authentic 3-gram tola wholesale measures${urduParenthesis}. Pure uncut fragrance compound by ${company} at ${priceDisplay}.`;

    fullHtmlDescription = `
<div class="space-y-6 text-gray-800">
  <div class="bg-[#faf8f5] border-l-4 border-[#1f3c2a] p-4 rounded-r-md shadow-2xs">
    <p class="text-sm font-medium text-gray-800 leading-relaxed m-0">
      <strong>${cleanName}</strong> is an artisanal concentrated perfume oil supplied in genuine 3-gram tola wholesale measures. Compounded by <strong>${company}</strong>, this rare uncut fragrance concentrate is bottled for fragrance collectors, connoisseurs, and boutique attar houses across Pakistan.
    </p>
  </div>

  <div>
    <h3 class="text-base font-serif font-bold text-gray-900 mb-2">Artisanal Purity and Longevity</h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      Characterized by an intensely concentrated formula, a single dab of ${cleanName} diffuses an intoxicating oriental sillage that develops over 36 hours. Its alcohol-free base is completely safe for direct skin application, blooming with rich resinous, floral, and woody undertones.
    </p>
  </div>

  <div class="bg-white border border-gray-200 rounded-md p-4 shadow-2xs">
    <h3 class="text-xs font-bold uppercase tracking-wider text-[#1f3c2a] mb-3">Commercial Wholesale Specifications</h3>
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 list-none p-0 m-0">
      <li><strong>Product Code / SKU:</strong> ${code}</li>
      <li><strong>Compound Manufacturer:</strong> ${company}</li>
      <li><strong>Unit of Measure:</strong> 3-Gram Tola</li>
      <li><strong>Wholesale Price:</strong> ${priceDisplay}</li>
      ${urduSpecLine}
      <li><strong>Quality Purity:</strong> 100% Uncut Artisanal Concentrate</li>
      <li><strong>Supply Origin:</strong> Bottle Gali, Saddar, Karachi</li>
    </ul>
  </div>
</div>`.trim();
  }

  return {
    cleanName,
    shortDescription,
    description: fullHtmlDescription,
    seoTitle,
    seoDescription,
  };
}

async function main() {
  console.log("Starting Wholesale Catalog Content & SEO Enrichment...");

  const products = await prisma.product.findMany({
    include: { brand: true, category: true },
  });

  console.log(`Found ${products.length} products to enrich.`);

  const BATCH_SIZE = 25;
  let updatedCount = 0;

  for (let i = 0; i < products.length; i += BATCH_SIZE) {
    const batch = products.slice(i, i + BATCH_SIZE);

    await Promise.all(
      batch.map(async (p) => {
        const enriched = buildRichContent(p, p.brand, p.category);

        await prisma.product.update({
          where: { id: p.id },
          data: {
            name: enriched.cleanName,
            shortDescription: enriched.shortDescription,
            description: enriched.description,
            seoTitle: enriched.seoTitle,
            seoDescription: enriched.seoDescription,
          },
        });
        updatedCount++;
      })
    );

    console.log(
      `Updated ${Math.min(i + BATCH_SIZE, products.length)} / ${products.length} products...`
    );
  }

  console.log(`\nSuccessfully updated all ${updatedCount} products with rich HTML content and professional SEO metadata!`);
}

main()
  .catch((err) => {
    console.error("Update Error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
