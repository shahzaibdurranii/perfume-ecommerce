import prisma from "@/lib/prisma";
import HeroClient from "./HeroClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Hero Banner Management | Admin Dashboard",
};

export default async function AdminHeroPage() {
  const slides = await prisma.heroSlide.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return <HeroClient initialSlides={serialize(slides)} />;
}
