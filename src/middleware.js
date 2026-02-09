// middleware.js
import { NextResponse } from "next/server";

export function middleware(request) {
  // Add any custom middleware logic here if needed
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Apply middleware to these routes if needed
    // "/dashboard/:path*",
  ],
};