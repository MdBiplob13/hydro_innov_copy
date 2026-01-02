import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Define protected routes - ONLY these require authentication
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/admin(.*)",
  "/account(.*)",
  "/profile(.*)",
  "/settings(.*)",
  "/user(.*)"
]);

// Public routes that should be accessible to everyone
const publicRoutes = [
  '/',
  '/water',
  '/solarpanels', 
  '/hvac',
  '/water/order',
  '/solarpanels/order',
  '/hvac/order',
  '/legal',
  '/contact',
  '/location',
  '/robots.txt',
  '/sitemap.xml',
  '/favicon.ico',
  '/images/(.*)',
  '/_next/(.*)',
  '/api/(.*)'
];

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;
  
  // Create response early to modify headers
  const response = NextResponse.next();
  
  // Remove any existing X-Robots-Tag headers that might be set by server
  response.headers.delete('X-Robots-Tag');
  
  // Set correct X-Robots-Tag header for ALL responses
  response.headers.set(
    'X-Robots-Tag', 
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  
  // Check if it's a public route
  const isPublic = publicRoutes.some(route => {
    // Convert route pattern to regex
    const pattern = route.replace(/\*/g, '.*').replace(/\(\.\*\)/g, '.*');
    const regex = new RegExp(`^${pattern}$`);
    return regex.test(pathname);
  });
  
  // If it's a public route, allow access
  if (isPublic) {
    return response;
  }
  
  // If it's a protected route, require authentication
  if (isProtectedRoute(req)) {
    // Protect the route
    await auth.protect();
    // Optionally set noindex for protected routes (if you don't want them indexed)
    // response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  
  return response;
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next/static|_next/image|favicon.ico|monitoring).*)",
  ],
};