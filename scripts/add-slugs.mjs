import fs from 'fs';
import path from 'path';

function slugify(text) {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
}

// Load current products
import { products } from '../data/products.js';

const usedSlugs = new Set();
const newProducts = products.map((product) => {
  // Base slug uses items + designer
  let baseString = `${product.items} ${product.designer || ''}`;
  
  // Clean up common useless words like "type", "il", "our version" if you wanted, 
  // but for now let's just use raw strings as requested
  baseString = baseString.replace(/TYPE/gi, '').trim();

  let slug = slugify(baseString);
  
  // Ensure uniqueness
  if (usedSlugs.has(slug)) {
    // Append the serial number or something to make it unique
    slug = `${slug}-${product.srNo}`;
  }
  
  usedSlugs.add(slug);
  
  // Return new object with slug
  return {
    ...product,
    slug
  };
});

// Write back to file
const fileContent = `const data = ${JSON.stringify(newProducts, null, 2)};\nexport { data as products };\n`;

const dataFilePath = path.join(process.cwd(), 'data', 'products.js');
fs.writeFileSync(dataFilePath, fileContent, 'utf-8');

console.log(`Successfully added unique slugs to ${newProducts.length} products.`);
