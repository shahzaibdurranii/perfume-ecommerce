import MediaLibraryClient from "./MediaLibraryClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Media Library | Admin Panel",
  description: "Browse, upload, and manage all fragrance imagery and media assets in Supabase Storage.",
};

export default function AdminMediaPage() {
  return <MediaLibraryClient />;
}
