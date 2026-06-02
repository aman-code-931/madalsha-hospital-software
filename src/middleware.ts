// import { withAuth } from "next-auth/middleware";

// export default withAuth({
//   pages: {
//     signIn: "/login",
//   },
// });

// export const config = {
//   matcher: [
//     "/employee/dashboard",
//     "/employee/history",
//     "/admin/dashboard",
//   ],
// };














import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware() {},
  {
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    "/employee/:path*",
    "/admin/:path*",
  ],
};