import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // this function runs after token is verified
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {

        const { pathname } = req.nextUrl;

        // If user not logged in
        if (!token) return false;

        // Protect admin routes
        if (pathname.startsWith("/dashboard")) {
          return token.role === "admin";
        }

        return true;
      },
    },
  }
);

// Which routes middleware should protect
export const config = {
  matcher: [
    "/cart",
    "/dashboard/:path*"
  ],
};