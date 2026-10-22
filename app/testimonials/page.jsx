import DynamicTestimonials from "@/components/DynamicTestimonials";
import Breadcrumbs from "@/components/Breadcrumbs";
import prisma from "@/lib/prisma";
import { SITE_CONFIG } from "@/lib/seo";
import { serialize } from "@/lib/utils";

export const revalidate = 86400;

export const metadata = {
  title: "Customer Testimonials | Premium Perfume Store Karachi",
  description:
    "Read genuine customer testimonials about Premium Perfume Store fragrances, attars, and service in Karachi.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/testimonials`,
  },
};

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <main className="bg-[var(--color-ivory)] min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Testimonials" }]} />
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-gold)] font-medium">
            Voices of Distinction
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-light text-[var(--color-text)]">
            Customer Testimonials
          </h1>
          <p className="text-xs text-gray-500 max-w-lg mx-auto leading-relaxed">
            Discover what fragrance lovers say about their experience with Premium Perfume Store.
          </p>
          <div className="luxury-divider" />
        </div>
        {testimonials.length > 0 ? (
          <DynamicTestimonials
            testimonials={serialize(testimonials)}
            showHeader={false}
            bare
          />
        ) : (
          <div className="luxury-card p-16 text-center text-sm text-gray-500">
            Customer testimonials will appear here soon.
          </div>
        )}
      </div>
    </main>
  );
}
