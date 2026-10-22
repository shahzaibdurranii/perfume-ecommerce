"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

/**
 * Fetch blog posts
 */
export async function getBlogPostsAction({
  status = "PUBLISHED",
  page = 1,
  limit = 12,
  includeUnpublished = false,
} = {}) {
  const where = includeUnpublished ? {} : { status };

  const [posts, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.blogPost.count({ where }),
  ]);

  return { posts, total, totalPages: Math.ceil(total / limit), page };
}

/**
 * Fetch single blog post by slug or ID
 */
export async function getBlogPostAction(identifier) {
  const post = await prisma.blogPost.findFirst({
    where: {
      OR: [{ id: identifier }, { slug: identifier }],
    },
  });

  return post;
}

/**
 * Create a new blog post
 */
export async function createBlogPostAction(data) {
  await requireAdmin();

  const {
    title,
    slug: customSlug,
    excerpt,
    content,
    featuredImage,
    author = "Premium Perfume Store",
    category = "Fragrance Guide",
    readTime = "5 min read",
    status = "PUBLISHED",
    seoTitle,
    seoDescription,
  } = data;

  if (!title?.trim() || !content?.trim()) {
    return { success: false, error: "Title and content are required." };
  }

  let finalSlug = slugify(customSlug?.trim() || title);
  const conflict = await prisma.blogPost.findUnique({
    where: { slug: finalSlug },
  });
  if (conflict) {
    finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
  }

  const post = await prisma.blogPost.create({
    data: {
      title: title.trim(),
      slug: finalSlug,
      excerpt: excerpt?.trim() || null,
      content: content.trim(),
      featuredImage: featuredImage || null,
      author: author?.trim() || "Premium Perfume Store",
      category: category?.trim() || "Fragrance Guide",
      readTime: readTime?.trim() || "5 min read",
      status,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
      seoTitle: seoTitle?.trim() || null,
      seoDescription: seoDescription?.trim() || null,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${finalSlug}`);
  revalidatePath("/admin/blog");

  return { success: true, post };
}

/**
 * Update an existing blog post
 */
export async function updateBlogPostAction(id, data) {
  await requireAdmin();

  const {
    title,
    slug: customSlug,
    excerpt,
    content,
    featuredImage,
    author,
    category,
    readTime,
    status,
    seoTitle,
    seoDescription,
  } = data;

  let finalSlug;
  if (customSlug?.trim() || title?.trim()) {
    finalSlug = slugify(customSlug?.trim() || title);
    const conflict = await prisma.blogPost.findFirst({
      where: { slug: finalSlug, NOT: { id } },
    });
    if (conflict) {
      finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
    }
  }

  const post = await prisma.blogPost.update({
    where: { id },
    data: {
      ...(title && { title: title.trim() }),
      ...(finalSlug && { slug: finalSlug }),
      excerpt: excerpt !== undefined ? excerpt?.trim() || null : undefined,
      content: content !== undefined ? content.trim() : undefined,
      featuredImage: featuredImage !== undefined ? featuredImage || null : undefined,
      author: author !== undefined ? author.trim() : undefined,
      category: category !== undefined ? category.trim() : undefined,
      readTime: readTime !== undefined ? readTime.trim() : undefined,
      status: status !== undefined ? status : undefined,
      seoTitle: seoTitle !== undefined ? seoTitle?.trim() || null : undefined,
      seoDescription: seoDescription !== undefined ? seoDescription?.trim() || null : undefined,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/admin/blog");

  return { success: true, post };
}

/**
 * Delete a blog post
 */
export async function deleteBlogPostAction(id) {
  await requireAdmin();

  const post = await prisma.blogPost.delete({
    where: { id },
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");

  return { success: true };
}
