import Link from "next/link";
import { generateBreadcrumbSchema } from "@/lib/seo";

export default function Breadcrumbs({ items }) {
  const breadcrumbSchema = generateBreadcrumbSchema(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-6 py-4"
      >
        <ol className="flex items-center flex-wrap gap-1 text-xs text-[var(--color-text-muted)]">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-1">
              {index > 0 && (
                <span className="text-[var(--color-border)]">/</span>
              )}
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-[var(--color-gold)] transition-colors tracking-wide"
                >
                  {item.name}
                </Link>
              ) : (
                <span className="text-[var(--color-text-secondary)] tracking-wide">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
