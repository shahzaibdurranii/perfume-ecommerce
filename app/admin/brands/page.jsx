import prisma from "@/lib/prisma";
import BrandsClient from "./BrandsClient";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Brand Management | Admin Dashboard",
};

export default async function AdminBrandsPage() {
  const brands = await prisma.brand.findMany({
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { name: "asc" }],
    include: {
      _count: {
        select: { products: true },
      },
    },
  });

  return <BrandsClient initialBrands={serialize(brands)} />;
}
