// Central SEO configuration for the entire site
// All business info, NAP data, and site-wide SEO constants

export const SITE_CONFIG = {
  name: "Premium Perfume Store",
  tagline: "Authentic Perfumes & Attar in Karachi",
  domain: "https://www.premiumperfumestore.com",
  locale: "en_PK",
  
  // Business NAP (Name, Address, Phone)
  business: {
    name: "Premium Perfume Store",
    legalName: "Premium Perfume Store",
    type: "PerfumeStore",
    description: "Karachi's trusted destination for authentic perfumes, attar, and branded fragrances. Located in Bottle Gali, Saddar — the heart of Pakistan's perfume trade.",
    foundingYear: 2023,
    
    address: {
      streetAddress: "Shop No 12, Narain wal ji street, Lawyers chamber, Bottle Gali, Seari Quarters",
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
    
    openingHours: [
      { days: "Monday-Friday", hours: "10:00-21:00" },
      { days: "Saturday", hours: "10:00-22:00" },
      { days: "Sunday", hours: "12:00-20:00" },
    ],
    
    // Schema.org opening hours specification format
    openingHoursSpecification: [
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "21:00",
      },
      {
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "22:00",
      },
      {
        dayOfWeek: ["Sunday"],
        opens: "12:00",
        closes: "20:00",
      },
    ],
    
    priceRange: "$$",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash, Cash on Delivery",
    areaServed: ["Karachi", "Sindh", "Pakistan"],
  },
  
  social: {
    tiktok: "https://www.tiktok.com/@premiumperfumestore",
    whatsapp: "https://wa.me/923322510815",
  },
  
  // Default OG image
  ogImage: "/images/premium-perfumes.JPG",
};

/**
 * Generate the LocalBusiness + Organization JSON-LD structured data
 */
export function generateOrganizationSchema() {
  const { business, domain, social } = SITE_CONFIG;
  
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Store"],
    "@id": `${domain}/#organization`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: domain,
    telephone: business.phone,
    email: business.email,
    foundingDate: `${business.foundingYear}`,
    image: `${domain}/images/premium-perfumes.JPG`,
    logo: `${domain}/images/logoonlyicon.png`,
    priceRange: business.priceRange,
    currenciesAccepted: business.currenciesAccepted,
    paymentAccepted: business.paymentAccepted,
    
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress,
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
    
    openingHoursSpecification: business.openingHoursSpecification.map(spec => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.dayOfWeek,
      opens: spec.opens,
      closes: spec.closes,
    })),
    
    areaServed: business.areaServed.map(area => ({
      "@type": "City",
      name: area,
    })),
    
    sameAs: Object.values(social).filter(url => url && url !== "#"),
    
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
 * Generate Product JSON-LD for a single product
 */
export function generateProductSchema(product) {
  const { domain, business } = SITE_CONFIG;
  
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.items,
    description: `${product.items} by ${product.designer} — authentic perfume oil available at Premium Perfume Store, Bottle Gali, Saddar, Karachi. Company: ${product.company}. Code: ${product.code}.`,
    sku: product.code,
    brand: {
      "@type": "Brand",
      name: product.designer,
    },
    manufacturer: {
      "@type": "Organization",
      name: product.company,
    },
    image: `${domain}/images/premium-perfumes.JPG`,
    url: `${domain}/product/${product.slug}`,
    category: "Perfume",
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.pack?.replace(/[^0-9]/g, '') || "0",
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: business.name,
      },
      areaServed: {
        "@type": "Country",
        name: "Pakistan",
      },
    },
  };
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
    mainEntity: faqs.map(faq => ({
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
    image: post.image ? `${domain}${post.image}` : `${domain}/images/premium-perfumes.JPG`,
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
        url: `${domain}/images/logoonlyicon.png`
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${domain}/blog/${post.slug}`
    }
  };
}
