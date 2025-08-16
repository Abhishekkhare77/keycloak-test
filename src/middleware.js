import { NextResponse } from "next/server";
import { auth } from "next-auth";

export async function middleware(req) {
  const session = await auth();
  const url = new URL(req.url);

  // Protect everything under /app (example)
  if (url.pathname.startsWith("/app") && !session) {
    return NextResponse.redirect(new URL("/login", url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/app/:path*"] };
