"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload, Loader2, X, Image as ImageIcon } from "lucide-react";
import { createBlogPostAction, updateBlogPostAction } from "@/app/actions/blog.actions";
import { uploadMediaAction, deleteMediaAction } from "@/app/actions/media.actions";
import RichTextEditor from "@/components/admin/RichTextEditor";
import MediaLibraryModal from "@/components/admin/MediaLibraryModal";

export default function BlogForm({ post }) {
  const router = useRouter();
  const isEditing = Boolean(post);

  const [title, setTitle] = useState(post?.title || "");
  const [slug, setSlug] = useState(post?.slug || "");
  const [category, setCategory] = useState(post?.category || "Fragrance Education");
  const [readTime, setReadTime] = useState(post?.readTime || "5 min read");
  const [author, setAuthor] = useState(post?.author || "Premium Perfume Store");
  const [status, setStatus] = useState(post?.status || "PUBLISHED");
  const [featuredImage, setFeaturedImage] = useState(post?.featuredImage || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [seoTitle, setSeoTitle] = useState(post?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(post?.seoDescription || "");

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [error, setError] = useState("");

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 25 * 1024 * 1024) {
      setError("Image size exceeds the 25MB limit.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", "blog-images");

      const res = await uploadMediaAction(formData);
      if (res.success) {
        setFeaturedImage(res.url);
      } else {
        setError(res.error || "Failed to upload featured image.");
      }
    } catch (err) {
      setError(err?.message || "Failed to upload featured image.");
    } finally {
      setUploading(false);
    }
  }

  async function handleRemoveImage() {
    const old = featuredImage;
    setFeaturedImage("");
    if (old) {
      deleteMediaAction("blog-images", old).catch(() => {});
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = {
        title: title.trim(),
        slug: slug.trim() || undefined,
        category,
        readTime,
        author,
        status,
        featuredImage,
        excerpt: excerpt.trim() || null,
        content: content.trim(),
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
      };

      if (isEditing) {
        await updateBlogPostAction(post.id, data);
      } else {
        await createBlogPostAction(data);
      }

      router.push("/admin/blog");
      router.refresh();
    } catch {
      setError("Failed to save post.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/blog"
            className="p-1.5 text-gray-500 hover:text-gray-900 border border-gray-300 bg-white rounded-xs"
          >
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-xl font-serif font-semibold text-gray-900">
            {isEditing ? `Edit Post: ${post.title}` : "New Blog Article"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-3 py-2 bg-white border border-gray-300 text-xs font-medium focus:outline-none"
          >
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs font-medium uppercase tracking-wider transition-colors rounded-xs disabled:opacity-50"
          >
            {loading ? "Saving..." : isEditing ? "Update Article" : "Publish Article"}
          </button>
        </div>
      </div>

      {error && <div className="p-3 text-xs bg-red-50 text-red-700 border border-red-200">{error}</div>}

      {/* Main Details */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Article Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. The Difference Between Attar and Modern Perfume Oils"
            className="w-full px-3 py-2 border border-gray-300 text-xs font-medium focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              URL Slug
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="auto-generated-if-empty"
              className="w-full px-3 py-2 border border-gray-300 text-xs font-mono focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Estimated Read Time
            </label>
            <input
              type="text"
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
            />
          </div>
        </div>

        {/* Featured Image */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Featured Header Image
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {featuredImage && (
              <div className="relative w-24 h-16 border border-gray-200 rounded-xs overflow-hidden shrink-0">
                <img
                  src={featuredImage}
                  alt=""
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-0 right-0 bg-red-600 text-white p-0.5 hover:bg-red-700"
                  title="Remove Image"
                >
                  <X size={12} />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMediaModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black text-xs font-medium rounded-xs transition-colors"
            >
              <ImageIcon size={14} />
              <span>Choose from Media Library</span>
            </button>
            <label className="cursor-pointer px-3 py-2 bg-gray-100 text-xs text-gray-700 hover:bg-gray-200 inline-flex items-center gap-2 rounded-xs">
              {uploading ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
              <span>{featuredImage ? "Change (Upload)" : "Upload from Device"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Excerpt / Summary
          </label>
          <textarea
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A short snippet that appears on blog cards and search results..."
            className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>

        <RichTextEditor
          label="Article Content (Supports headings, bold, lists, quotes, and inline images) *"
          value={content}
          onChange={setContent}
          placeholder="Write your article content here..."
          minHeight="380px"
          bucket="blog-images"
        />
      </div>

      {/* SEO Section */}
      <div className="bg-white border border-gray-200 p-6 rounded-xs shadow-2xs space-y-4">
        <h2 className="text-xs font-semibold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
          SEO Meta Tags
        </h2>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Meta Title
          </label>
          <input
            type="text"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Meta Description
          </label>
          <textarea
            rows={2}
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 text-xs focus:outline-none"
          />
        </div>
      </div>

      <MediaLibraryModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        onSelect={(item) => {
          if (item?.url) setFeaturedImage(item.url);
        }}
        multiple={false}
        initialBucket="blog-images"
        title="Select Featured Article Image"
      />
    </form>
  );
}
