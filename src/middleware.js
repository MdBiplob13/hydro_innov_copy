import { NextResponse } from "next/server";

export function middleware(req) {
  const url = req.nextUrl;

  if (url.searchParams.has("__clerk_handshake")) {
    url.search = ""; // remove all query params
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}