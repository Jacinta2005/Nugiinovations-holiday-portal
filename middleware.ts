import { NextResponse, type NextRequest } from "next/server";
import { canAccessPath, homeForRole, homeForSession, parseSession } from "@/lib/portal/session";

const publicPaths = ["/login", "/register", "/forgot-password", "/reset-password", "/onboard"];

export const middleware = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const session = parseSession(request.cookies.get("portal_session")?.value);
  const isPublic = publicPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  if (!session && !isPublic && pathname !== "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (session && (pathname === "/" || pathname === "/login" || pathname === "/onboard")) {
    const url = request.nextUrl.clone();
    url.pathname = homeForSession(session);
    return NextResponse.redirect(url);
  }

  if (session && pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  if (session && !canAccessPath(session.role, pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = homeForRole(session.role);
    return NextResponse.redirect(url);
  }

  if (!session && pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand|screenshots|assets|fonts|api|.*\\..*).*)"],
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand|baron|screenshots|assets|fonts|api).*)"],
};
