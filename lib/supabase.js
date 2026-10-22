import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Public client for client/read-only operations if needed
export const supabasePublic = createClient(supabaseUrl, supabaseAnonKey);

// Privileged server-only client for storage uploads/deletions (never exposed to browser)
export const supabaseAdmin = createClient(
  supabaseUrl,
  supabaseServiceRoleKey || supabaseAnonKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

/**
 * Get public CDN URL for an object in a bucket
 */
export function getStoragePublicUrl(bucket, path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(path);
  return data?.publicUrl || "";
}

/**
 * Upload a file to a Supabase bucket (server-side only)
 */
export async function uploadToStorage(bucket, path, fileBuffer, contentType) {
  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .upload(path, fileBuffer, {
      contentType,
      cacheControl: "31536000",
      upsert: true,
    });

  if (error) {
    console.error(`Storage upload error [${bucket}/${path}]:`, error);
    throw new Error(error.message);
  }

  return getStoragePublicUrl(bucket, data.path);
}

/**
 * Delete a file or folder from a Supabase bucket
 */
export async function deleteFromStorage(bucket, path) {
  if (!path) return;
  try {
    // 1. Direct file remove
    await supabaseAdmin.storage.from(bucket).remove([path]);

    // 2. In case path is a folder (e.g. "reviews"), remove all objects inside it
    const { data: subFiles } = await supabaseAdmin.storage.from(bucket).list(path, { limit: 100 });
    if (subFiles && subFiles.length > 0) {
      const pathsToRemove = subFiles
        .filter((sf) => sf && sf.name)
        .map((sf) => `${path}/${sf.name}`);
      if (pathsToRemove.length > 0) {
        await supabaseAdmin.storage.from(bucket).remove(pathsToRemove);
      }
    }
  } catch (error) {
    console.error(`Storage delete error [${bucket}/${path}]:`, error);
  }
}

/**
 * List files from a Supabase bucket
 */
export async function listFromStorage(bucket, path = "", options = {}) {
  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .list(path, {
      limit: options.limit || 100,
      offset: options.offset || 0,
      sortBy: options.sortBy || { column: "created_at", order: "desc" },
    });

  if (error) {
    console.error(`Storage list error [${bucket}]:`, error);
    return [];
  }
  return data || [];
}
