import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// ONLY routes that truly require auth
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/admin(.*)",
  "/account(.*)",
  "/profile(.*)",
  "/settings(.*)",
  "/user(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  // If route is protected, enforce auth
  if (isProtectedRoute(req)) {
    await auth.protect();
  }

  // Let Next.js handle response & headers
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|monitoring).*)",
  ],
};
