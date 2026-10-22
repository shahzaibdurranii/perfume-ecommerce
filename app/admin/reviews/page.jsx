import prisma from "@/lib/prisma";
import ReviewsClient from "./ReviewsClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      product: { select: { id: true, name: true, slug: true } },
    },
  });

  return <ReviewsClient initialReviews={serialize(reviews)} />;
}
