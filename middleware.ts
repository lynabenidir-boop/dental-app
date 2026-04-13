import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const role = request.cookies.get("role")?.value

  const isLoginPage = request.nextUrl.pathname === "/login"

  // 🔐 si pas connecté → redirect login
  if (!role && !isLoginPage) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/patients/:path*",
    "/rdv/:path*",
    "/clinique/:path*",
    "/imagerie/:path*",
    "/ordonnances/:path*",
    "/facturation/:path*",
    "/devis/:path*",
    "/stocks/:path*",
    "/protheses/:path*",
    "/statistiques/:path*",
  ],
}