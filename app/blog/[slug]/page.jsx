import prisma from "@/lib/prisma";
import BlogPostLayout from "@/components/BlogPostLayout";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!post || post.status !== "PUBLISHED") {
    return {
      title: "Article Not Found",
      description: "The requested article is not available.",
    };
  }

  const title = post.seoTitle || `${post.title} | Premium Perfume Store Blog`;
  const description = post.seoDescription || post.excerpt || post.title;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_CONFIG.domain}/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      type: "article",
      images: [
        {
          url: post.featuredImage || "/images/hero2.jpg",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function DynamicBlogPostPage({ params }) {
  const { slug } = await params;

  const post = await prisma.blogPost.findUnique({
    where: { slug },
  });

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title },
  ];

  return (
    <BlogPostLayout
      title={post.title}
      description={post.excerpt || post.title}
      slug={post.slug}
      date={post.publishedAt || post.createdAt}
      readTime={post.readTime}
      category={post.category}
      image={post.featuredImage || "/images/hero2.jpg"}
      imageAlt={post.title}
      breadcrumbItems={breadcrumbs}
    >
      <div
        className="rich-prose max-w-none space-y-4"
        dangerouslySetInnerHTML={{
          __html: post.content?.includes("<")
            ? post.content
            : post.content?.replace(/\n\n/g, "<br/><br/>") || "",
        }}
      />
    </BlogPostLayout>
  );
}
