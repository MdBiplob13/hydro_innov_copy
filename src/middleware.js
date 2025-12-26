import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// List of crawlers/user-agents to allow (Googlebot, Bingbot, etc.)
const crawlers = [
  'googlebot', 'bingbot', 'slurp', 'duckduckbot', 'baiduspider',
  'yandexbot', 'facebot', 'facebookexternalhit', 'twitterbot',
  'rogerbot', 'linkedinbot', 'embedly', 'quora link preview',
  'showyoubot', 'outbrain', 'pinterest', 'developers.google.com',
  'whatsapp', 'telegrambot', 'discordbot', 'slackbot', 'applebot',
  'redditbot', 'semrushbot', 'ahrefsbot', 'mozbot',
  'archive.org_bot', 'telegrambot', 'discordbot'
];

// List of public routes that should be accessible to everyone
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
  '/api/test-crawler', // Add this test endpoint if you create it
  '/favicon.ico',
  '/images/:path*', // Allow access to all images
  '/_next/:path*' // Allow Next.js static files
];

// Only protect dashboard routes
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/admin(.*)",
  "/account(.*)",
  "/profile(.*)",
  "/settings(.*)"
]);

// Custom function to check if request is from a crawler
function isCrawler(req) {
  const userAgent = req.headers.get('user-agent') || '';
  const referer = req.headers.get('referer') || '';
  
  // Check if it's a known crawler
  const isKnownCrawler = crawlers.some(bot => 
    userAgent.toLowerCase().includes(bot.toLowerCase())
  );
  
  // Also check for common crawler patterns
  const isCrawlerPattern = 
    userAgent.includes('bot') ||
    userAgent.includes('crawler') ||
    userAgent.includes('spider') ||
    userAgent.includes('Bot') ||
    userAgent.includes('Crawler') ||
    userAgent.includes('Spider') ||
    referer.includes('google.com') ||
    referer.includes('bing.com') ||
    referer.includes('search.yahoo.com');
  
  return isKnownCrawler || isCrawlerPattern;
}

// Custom function to check if route is public
function isPublicRoute(pathname) {
  // Check exact matches
  if (publicRoutes.includes(pathname)) {
    return true;
  }
  
  // Check pattern matches
  for (const route of publicRoutes) {
    if (route.includes(':path*')) {
      const baseRoute = route.replace('/:path*', '');
      if (pathname.startsWith(baseRoute + '/') || pathname === baseRoute) {
        return true;
      }
    }
  }
  
  // Check if it's a static file
  if (pathname.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|webp|woff|woff2|ttf|eot)$/)) {
    return true;
  }
  
  return false;
}

export default clerkMiddleware(async (auth, req) => {
  const { pathname } = req.nextUrl;
  
  // 1. FIRST: Check if it's a crawler - if yes, allow access to public routes
  if (isCrawler(req)) {
    console.log(`Crawler detected: ${req.headers.get('user-agent')?.substring(0, 50)}...`);
    
    // Allow crawlers to access all pages (they need to index everything)
    // But still check if they're trying to access protected routes
    if (isProtectedRoute(req)) {
      // For protected routes, redirect to home or show 404 for crawlers
      const url = req.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
    
    // For crawlers, bypass Clerk entirely for public content
    return NextResponse.next();
  }
  
  // 2. Check if it's a public route (for all users, including non-crawlers)
  if (isPublicRoute(pathname)) {
    // For public routes, skip authentication
    return NextResponse.next();
  }
  
  // 3. Check if it's an API route
  if (pathname.startsWith('/api/')) {
    // For API routes, you can add authentication logic here if needed
    // For now, allow all API access
    return NextResponse.next();
  }
  
  // 4. Check if it's a protected route
  if (isProtectedRoute(req)) {
    // Protect the route - Clerk will handle authentication
    await auth.protect();
  }
  
  // 5. For all other requests, continue
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Run middleware on all routes except:
    // - Static files (images, fonts, etc.)
    // - Next.js internals
    // - Favicon
    "/((?!_next/static|_next/image|favicon.ico|api/test-crawler).*)",
  ],
};

// Optional: Add API route for testing crawler detection
// Create this file: app/api/crawler-test/route.js
/*
export async function GET(request) {
  const userAgent = request.headers.get('user-agent') || '';
  const isCrawler = crawlers.some(bot => 
    userAgent.toLowerCase().includes(bot.toLowerCase())
  );
  
  return new Response(JSON.stringify({
    userAgent,
    isCrawler,
    timestamp: new Date().toISOString(),
    message: isCrawler ? "Hello crawler!" : "Hello human!"
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache',
    }
  });
}
*/