import { NextRequest, NextResponse } from "next/server";

export { default } from "next-auth/middleware";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  //const token = await getToken({req: request});
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  //const url = request.nextUrl
  // if(token && ( url.pathname.startsWith("/sign-in") || url.pathname.startsWith("/sign-up") ||  url.pathname.startsWith("/verify") ||  url.pathname.startsWith("/") ))
  // {
  //     return NextResponse.redirect(new URL("/dashboard", request.url))
  // }

  const { pathname } = request.nextUrl;

  // 🔒 Not logged in → block dashboard
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  // 🔓 Logged in → block auth pages
  if (
    token &&
    (pathname.startsWith("/sign-in") ||
      pathname.startsWith("/sign-up") ||
      pathname.startsWith("/verify"))
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// export const config = {
//   matcher: ["/sign-in", "/sign-up", "/", "/dashboard/:path*", "/verify/:path*"],
// };


export const config = {
  matcher: [
    "/dashboard/:path*",
    "/sign-in",
    "/sign-up",
    "/verify/:path*",
  ],
};