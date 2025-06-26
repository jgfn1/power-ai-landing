import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Get the path of the request
  const path = request.nextUrl.pathname;

  // Define public paths that don't require authentication
  const isPublicPath =
    path === "/" || path === "/login" || path.startsWith("/dashboard/preview");

  // Check if the user is authenticated by looking for the isAuthenticated cookie
  const isAuthenticated = request.cookies.has("isAuthenticated");

  // Redirect logic
  if (!isPublicPath && !isAuthenticated) {
    // If trying to access a protected route without authentication, redirect to login
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (path === "/login" && isAuthenticated) {
    // If already authenticated and trying to access login, redirect to dashboard
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Allow the request to continue
  return NextResponse.next();
}

// Define which paths this middleware will run on
export const config = {
  matcher: [
    // Match all routes except for static files, api routes, and _next
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
