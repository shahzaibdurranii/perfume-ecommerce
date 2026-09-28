import { redirect } from "next/navigation";
import Image from "next/image";

export const metadata = {
  title: "Temporarily Unavailable | Premium Perfume Store",
  description:
    "Premium Perfume Store is temporarily unavailable for maintenance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  if (process.env.MAINTENANCE_MODE?.toLowerCase() !== "true") {
    redirect("/");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-14 text-black sm:px-10">
      <div className="relative z-10 w-full max-w-2xl text-center">
        <Image
          src="/images/logoonlyicon.png"
          alt="Premium Perfume Store"
          width={360}
          height={360}
          className="mx-auto mb-8 h-24 w-24 object-contain sm:h-28 sm:w-28"
          priority
        />

        <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#d4af37]">
          Premium Perfume Store
        </p>

        <h1 className="font-display text-4xl font-light leading-tight text-black sm:text-6xl">
          We&apos;ll be back shortly.
        </h1>

        <div className="mx-auto my-7 h-px w-16 bg-[#d4af37]" />

        <p className="mx-auto max-w-md text-base leading-relaxed text-black/65">
          We&apos;re making a few improvements. Please check back soon.
        </p>
      </div>
    </main>
  );
}
