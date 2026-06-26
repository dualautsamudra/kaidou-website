import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["id", "jp"],
  defaultLocale: "id",
});

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
