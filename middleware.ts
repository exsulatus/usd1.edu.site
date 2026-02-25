import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Only the USD1 landing page is publicly visible.
 * All other routes redirect to /usd1 until the edu site is ready to launch.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow /usd1 and any path under it (e.g. /usd1/how-to-buy)
  if (pathname === "/usd1" || pathname.startsWith("/usd1/")) {
    return NextResponse.next();
  }

  // Redirect everything else to the landing page
  const url = request.nextUrl.clone();
  url.pathname = "/usd1";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|images|icon\\.svg|favicon\\.ico).*)"],
};
