// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Only allow public access to / and OAuth consent page
const publicRoutes = ["/", "/oauth/authorize"];

export function proxy(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  const pathname = request.nextUrl.pathname;

  const isPublic = publicRoutes.includes(pathname);

  if (!isPublic && !session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*|api).*)"],
};
