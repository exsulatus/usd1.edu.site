import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Temporary middleware: serves the /usd1 landing page for ALL routes.
 * Remove this file when the edu site is ready to launch.
 *
 * DISABLED: edu site (Learn, rivers, etc.) is now the primary experience.
 * Visit /usd1 for the token landing page.
 */
export function middleware(request: NextRequest) {
  // Let all routes through — edu site is primary
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|images|icon\\.svg|favicon\\.ico).*)"],
};
