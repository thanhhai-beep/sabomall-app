import {  NextResponse } from "next/server"

// This function can be marked `async` if using `await` inside
export async function middleware() {
  // const publicPaths = ["/login", "/signup", "/open-id", "/sitemap", "/authentication", "/sapo", "/logout"]
  // const path = req.nextUrl.pathname
  // console.log({path})
  // if (publicPaths.some((publicPath) => path.startsWith(publicPath))) {
  //   return NextResponse.next()
  // }
  // const token = req.cookies.get("accessToken")
  // if (!token) {
  //   const url = req.nextUrl.clone()
  //   url.pathname = "/login"
  //   return NextResponse.redirect(url)
  // }
  return NextResponse.next()
}

// See "Matching Paths" below to learn more
// export const config = {
//   matcher: ["/cart", "/cart-confirm/:path*", "/orders/:path*", "/address/:path*", "/products/:path*", "/", "/prepaid-account/history"],
//   // matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
// }
