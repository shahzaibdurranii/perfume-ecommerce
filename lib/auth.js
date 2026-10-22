import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import crypto from "crypto";

const SESSION_COOKIE_NAME = "admin_session";
const SESSION_EXPIRY = "7d"; // 7 days

function getSecretKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET must be configured.");
  }

  return new TextEncoder().encode(secret);
}

/**
 * Verify admin credentials in constant-time to prevent timing attacks
 */
export function verifyAdminCredentials(email, password) {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword || !email || !password) {
    return false;
  }

  // Constant-time comparison for email
  const emailBuffer = Buffer.from(email.trim().toLowerCase());
  const adminEmailBuffer = Buffer.from(adminEmail.trim().toLowerCase());
  const isEmailMatch =
    emailBuffer.length === adminEmailBuffer.length &&
    crypto.timingSafeEqual(emailBuffer, adminEmailBuffer);

  // Constant-time comparison for password
  const passBuffer = Buffer.from(password);
  const adminPassBuffer = Buffer.from(adminPassword);
  const isPassMatch =
    passBuffer.length === adminPassBuffer.length &&
    crypto.timingSafeEqual(passBuffer, adminPassBuffer);

  return isEmailMatch && isPassMatch;
}

/**
 * Create a signed admin session and store it in an HTTP-only cookie
 */
export async function createAdminSession(email) {
  const secretKey = getSecretKey();
  const token = await new SignJWT({ role: "admin", email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(SESSION_EXPIRY)
    .sign(secretKey);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
  });

  return token;
}

/**
 * Verify the current admin session from cookies
 */
export async function verifyAdminSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return null;
    }

    const secretKey = getSecretKey();
    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
    });

    if (payload.role !== "admin" || payload.email !== process.env.ADMIN_EMAIL) {
      return null;
    }

    return {
      isAdmin: true,
      email: payload.email,
    };
  } catch {
    return null;
  }
}

/**
 * Protect Server Actions: throws error if session is invalid
 */
export async function requireAdmin() {
  const session = await verifyAdminSession();
  if (!session) {
    throw new Error("Unauthorized. Admin access required.");
  }
  return session;
}

/**
 * Clear admin session cookie
 */
export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
