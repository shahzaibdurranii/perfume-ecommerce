import { headers } from "next/headers";

const buckets = new Map();

export async function enforceRateLimit(name, limit, windowMs) {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for") || "";
  const clientKey = forwardedFor.split(",")[0].trim() || "unknown";
  const key = `${name}:${clientKey}`;
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || now - current.startedAt >= windowMs) {
    buckets.set(key, { count: 1, startedAt: now });
    return true;
  }

  if (current.count >= limit) {
    return false;
  }

  current.count += 1;
  return true;
}
