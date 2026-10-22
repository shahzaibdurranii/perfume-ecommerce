export function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
}

/**
 * Safely serializes Prisma models (converting Prisma.Decimal, Date, etc.)
 * into plain JSON objects so they can cross React Server Component / Client Component boundaries
 * without triggering "Only plain objects can be passed to Client Components" errors.
 */
export function serialize(data) {
  if (data === null || data === undefined) return data;
  return JSON.parse(JSON.stringify(data));
}

