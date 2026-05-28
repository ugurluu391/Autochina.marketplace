import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

/**
 * Middleware — qorunan route-ları Edge-də yoxlayır.
 * authConfig.callbacks.authorized burada işləyir (Prisma çağırmır).
 */
export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/seller/dashboard/:path*",
    "/seller/products/:path*",
    "/seller/setup",
    "/login",
    "/register",
  ],
};
