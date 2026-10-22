import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE_NAME = "admin_session";

function isMaintenanceModeEnabled() {
  return process.env.MAINTENANCE_MODE?.toLowerCase() === "true";
}

function getSecretKey() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET must be configured.");
  }

  return new TextEncoder().encode(secret);
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith("/admin");

  if (!isAdminRoute && isMaintenanceModeEnabled()) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-maintenance-mode", "true");

    if (pathname === "/maintenance") {
      return NextResponse.next({ request: { headers: requestHeaders } });
    }

    return NextResponse.rewrite(new URL("/maintenance", request.url), {
      request: { headers: requestHeaders },
    });
  }

  // Only authenticate /admin routes.
  if (!isAdminRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  let isAuthenticated = false;

  if (token) {
    try {
      const secretKey = getSecretKey();
      const { payload } = await jwtVerify(token, secretKey, {
        algorithms: ["HS256"],
      });
      if (payload.role === "admin") {
        isAuthenticated = true;
      }
    } catch {
      isAuthenticated = false;
    }
  }

  // If visiting /admin/login while authenticated, redirect to /admin
  if (pathname === "/admin/login") {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // If visiting any other /admin route while NOT authenticated, redirect to /admin/login
  if (!isAuthenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images|robots.txt|sitemap.xml).*)",
  ],
};
