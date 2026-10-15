"use server";

import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { revalidatePath } from "next/cache";

/**
 * Fetch testimonials
 */
export async function getTestimonialsAction({ activeOnly = false } = {}) {
  const where = activeOnly ? { isActive: true } : {};

  return await prisma.testimonial.findMany({
    where,
    orderBy: { sortOrder: "asc" },
  });
}

/**
 * Create testimonial
 */
export async function createTestimonialAction(data) {
  await requireAdmin();

  const { name, designation, company, image, content, rating = 5, isActive = true, sortOrder = 0 } = data;

  if (!name?.trim() || !content?.trim()) {
    return { success: false, error: "Name and testimonial content are required." };
  }

  const testimonial = await prisma.testimonial.create({
    data: {
      name: name.trim(),
      designation: designation?.trim() || null,
      company: company?.trim() || null,
      image: image || null,
      content: content.trim(),
      rating: Math.max(1, Math.min(5, Number(rating) || 5)),
      isActive: Boolean(isActive),
      sortOrder: Number(sortOrder) || 0,
    },
  });

  revalidatePath("/");
  revalidatePath("/testimonials");
  revalidatePath("/admin/testimonials");

  return { success: true, testimonial };
}

/**
 * Update testimonial
 */
export async function updateTestimonialAction(id, data) {
  await requireAdmin();

  const { name, designation, company, image, content, rating, isActive, sortOrder } = data;

  const testimonial = await prisma.testimonial.update({
    where: { id },
    data: {
      ...(name && { name: name.trim() }),
      designation: designation !== undefined ? designation?.trim() || null : undefined,
      company: company !== undefined ? company?.trim() || null : undefined,
      image: image !== undefined ? image || null : undefined,
      content: content !== undefined ? content.trim() : undefined,
      rating: rating !== undefined ? Math.max(1, Math.min(5, Number(rating))) : undefined,
      isActive: isActive !== undefined ? Boolean(isActive) : undefined,
      sortOrder: sortOrder !== undefined ? Number(sortOrder) : undefined,
    },
  });

  revalidatePath("/");
  revalidatePath("/testimonials");
  revalidatePath("/admin/testimonials");

  return { success: true, testimonial };
}

/**
 * Delete testimonial
 */
export async function deleteTestimonialAction(id) {
  await requireAdmin();

  await prisma.testimonial.delete({
    where: { id },
  });

  revalidatePath("/");
  revalidatePath("/testimonials");
  revalidatePath("/admin/testimonials");

  return { success: true };
}
