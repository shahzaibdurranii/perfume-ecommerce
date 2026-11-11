// Central SEO configuration for the entire site
// All business info, NAP data, and site-wide SEO constants

export const SITE_CONFIG = {
  name: "Premium Perfume Store",
  tagline: "Authentic Perfumes & Attar in Karachi",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://www.premiumperfumestore.com",
  locale: "en_PK",

  // Business NAP (Name, Address, Phone)
  business: {
    name: "Premium Perfume Store",
    legalName: "Premium Perfume Store",
    type: "PerfumeStore",
    description:
      "Karachi's trusted destination for authentic perfumes, attar, and branded fragrances. Located in Bottle Gali, Saddar — the heart of Pakistan's perfume trade.",
    foundingYear: 2023,

    address: {
      streetAddress:
        "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters",
      addressLocality: "Saddar",
      addressCity: "Karachi",
      addressRegion: "Sindh",
      postalCode: "74200",
      addressCountry: "PK",
      full: "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters, Karachi, 74200, Pakistan",
    },

    phone: "+92 332 2510815",
    phoneRaw: "+923322510815",
    whatsapp: "923322510815",
    email: "faizanhussain.syed@gmail.com",

    // Geo coordinates for Bottle Gali, Saddar, Karachi
    geo: {
      latitude: 24.8550421,
      longitude: 67.0090323,
    },

    openingHours: [{ days: "Monday-Sunday", hours: "09:00-18:00" }],

    // Schema.org opening hours specification format
    openingHoursSpecification: [
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],

    priceRange: "$$",
    currenciesAccepted: "PKR",
    paymentAccepted: "Direct Bank Transfer, Advance Payment",
    areaServed: ["Karachi", "Sindh", "Pakistan"],
  },

  social: {
    tiktok: "https://www.tiktok.com/@premiumperfumestore",
    whatsapp: "https://wa.me/923322510815",
  },

  // Default Shipping Settings for Google Merchant Listings
  shipping: {
    country: "PK",
    currency: "PKR",
    rate: "0",
    handlingTime: {
      minValue: 0,
      maxValue: 1,
      unitCode: "DAY",
    },
    transitTime: {
      minValue: 1,
      maxValue: 5,
      unitCode: "DAY",
    },
  },

  // Merchant Return Policy for Google Merchant Listings
  returnPolicy: {
    applicableCountry: "PK",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 7,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
    merchantReturnLink:
      "https://www.premiumperfumestore.com/refund-policy",
  },

  // Default OG image
  ogImage: "/images/premium-perfumes.JPG",
};

/**
 * Generate the LocalBusiness + Organization JSON-LD structured data
 */
export function generateOrganizationSchema(customSettings = null) {
  const { business, domain, social } = SITE_CONFIG;

  const name = customSettings?.storeName || business.name;
  const telephone = customSettings?.contactPhone || business.phone;
  const email = customSettings?.email || business.email;
  const addressText = customSettings?.address || business.address.full;
  const whatsappNum = customSettings?.whatsappNumber || business.whatsapp;

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Store"],
    "@id": `${domain}/#organization`,
    name: name,
    legalName: name,
    description: business.description,
    url: domain,
    telephone: telephone,
    email: email,
    foundingDate: `${business.foundingYear}`,
    image: `${domain}/images/premium-perfumes.JPG`,
    logo: `${domain}/images/logoonlyicon.png`,
    priceRange: business.priceRange,
    currenciesAccepted: business.currenciesAccepted,
    paymentAccepted: business.paymentAccepted,

    address: {
      "@type": "PostalAddress",
      streetAddress: addressText,
      addressLocality: `${business.address.addressLocality}, ${business.address.addressCity}`,
      addressRegion: business.address.addressRegion,
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },

    openingHoursSpecification: business.openingHoursSpecification.map(
      (spec) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: spec.dayOfWeek,
        opens: spec.opens,
        closes: spec.closes,
      }),
    ),

    areaServed: business.areaServed.map((area) => ({
      "@type": "City",
      name: area,
    })),

    sameAs: Object.values(social).filter((url) => url && url !== "#"),

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Perfume Collection",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Men's Perfumes",
          url: `${domain}/mens`,
        },
        {
          "@type": "OfferCatalog",
          name: "Women's Perfumes",
          url: `${domain}/womens`,
        },
        {
          "@type": "OfferCatalog",
          name: "Unisex Perfumes",
          url: `${domain}/unisex`,
        },
      ],
    },
  };
}

/**
 * Generate Product JSON-LD for a single product with full Merchant Listing and Product Snippet support
 */
export function generateProductSchema(product) {
  const { domain, business, shipping, returnPolicy } = SITE_CONFIG;

  const currentYear = new Date().getFullYear();
  const validFrom =
    product.validFrom || product.created_at || `${currentYear}-01-01`;
  const priceValidUntil = product.priceValidUntil || `${currentYear + 1}-12-31`;

  const hasRetailPrice =
    product.price !== undefined &&
    product.price !== null &&
    product.price !== "" &&
    Number.isFinite(Number(product.price));

  // Product image URL
  const imageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `${domain}${product.image}`
    : `${domain}/images/premium-perfumes.JPG`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.items || product.name,
    description:
      product.description ||
      `${product.items} by ${product.designer} — authentic perfume oil available at Premium Perfume Store, Bottle Gali, Saddar, Karachi. Company: ${product.company}. Code: ${product.code}.`,
    sku: product.code || product.slug || String(product.srNo || ""),
    mpn: product.code || undefined,
    category: "Perfume",
    image: imageUrl,
    url: `${domain}/product/${product.slug}`,
    brand: {
      "@type": "Brand",
      name: product.designer || business.name,
    },
    manufacturer: product.company
      ? {
          "@type": "Organization",
          name: product.company,
        }
      : undefined,
  };

  if (hasRetailPrice) {
    schema.offers = {
      "@type": "Offer",
      url: `${domain}/product/${product.slug}`,
      priceCurrency: product.currency || shipping.currency || "PKR",
      price: String(product.price),
      validFrom,
      priceValidUntil,
      itemCondition: "https://schema.org/NewCondition",
      availability:
        product.inStock === false
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: business.name,
      },
      areaServed: {
        "@type": "Country",
        name: "Pakistan",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: product.shippingRate ?? shipping.rate,
          currency: product.currency || shipping.currency || "PKR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: product.shippingCountry || shipping.country || "PK",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: shipping.handlingTime.minValue,
            maxValue: shipping.handlingTime.maxValue,
            unitCode: shipping.handlingTime.unitCode,
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: shipping.transitTime.minValue,
            maxValue: shipping.transitTime.maxValue,
            unitCode: shipping.transitTime.unitCode,
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry:
          product.returnCountry || returnPolicy.applicableCountry || "PK",
        returnPolicyCategory: returnPolicy.returnPolicyCategory,
        merchantReturnDays:
          product.returnDays || returnPolicy.merchantReturnDays,
        returnMethod: returnPolicy.returnMethod,
        returnFees: returnPolicy.returnFees,
        merchantReturnLink:
          returnPolicy.merchantReturnLink || `${domain}/delivery-information`,
      },
    };
  }

  // Clean undefined properties
  if (!schema.mpn) delete schema.mpn;
  if (!schema.manufacturer) delete schema.manufacturer;

  // Add aggregateRating ONLY if real rating/reviews data exists
  if (
    product.aggregateRating &&
    (product.aggregateRating.ratingValue || product.aggregateRating.rating)
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(
        product.aggregateRating.ratingValue || product.aggregateRating.rating,
      ),
      reviewCount:
        product.aggregateRating.reviewCount ||
        product.aggregateRating.ratingCount ||
        product.reviews?.length ||
        1,
      bestRating: String(product.aggregateRating.bestRating || "5"),
      worstRating: String(product.aggregateRating.worstRating || "1"),
    };
  } else if (
    product.rating &&
    (product.reviewCount ||
      (Array.isArray(product.reviews) && product.reviews.length > 0))
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(product.rating),
      reviewCount: product.reviewCount || product.reviews.length,
      bestRating: "5",
      worstRating: "1",
    };
  }

  // Add individual reviews ONLY if real review data exists
  if (Array.isArray(product.reviews) && product.reviews.length > 0) {
    schema.review = product.reviews.map((rev) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name:
          typeof rev.author === "string"
            ? rev.author
            : rev.author?.name || "Customer",
      },
      datePublished: rev.datePublished || rev.date || validFrom,
      reviewBody: rev.reviewBody || rev.comment || rev.text || "",
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(rev.ratingValue || rev.rating || "5"),
        bestRating: "5",
        worstRating: "1",
      },
    }));
  }

  return schema;
}

/**
 * Generate BreadcrumbList JSON-LD
 */
export function generateBreadcrumbSchema(items) {
  const { domain } = SITE_CONFIG;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.href ? `${domain}${item.href}` : undefined,
    })),
  };
}

/**
 * Generate FAQPage JSON-LD
 */
export function generateFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate WebSite JSON-LD with SearchAction
 */
export function generateWebSiteSchema() {
  const { domain, name } = SITE_CONFIG;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${domain}/#website`,
    name: name,
    url: domain,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${domain}/products?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Generate BlogPosting JSON-LD
 */
export function generateBlogPostingSchema(post) {
  const { domain, business } = SITE_CONFIG;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description || post.excerpt,
    image: post.image
      ? `${domain}${post.image}`
      : `${domain}/images/premium-perfumes.JPG`,
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    author: {
      "@type": "Organization",
      name: "Premium Perfume Store Team",
      url: `${domain}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: business.name,
      logo: {
        "@type": "ImageObject",
        url: `${domain}/images/logoonlyicon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${domain}/blog/${post.slug}`,
    },
  };
}
