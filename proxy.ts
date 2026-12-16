import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, hasLocale, localeCookie } from "@/lib/i18n/config";

/**
 * Every page lives under /bn or /en. A bare path (/, /tools) is redirected to the
 * visitor's saved language (cookie) or Bangla, the default. We do not guess from
 * Accept-Language: many Bangladeshi browsers are set to English while the visitor prefers Bangla.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (hasLocale(first)) return;

  const saved = request.cookies.get(localeCookie)?.value;
  const locale = saved && hasLocale(saved) ? saved : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and any path with a file extension (icons, images, robots.txt, sitemap.xml).
  matcher: ["/((?!_next|.*[.]).*)"],
};
