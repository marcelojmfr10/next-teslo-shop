import NextAuth from "next-auth";
import { authConfig } from "./app/auth.config";

const { auth } = NextAuth(authConfig);

export { auth as proxy };

export const config = {
  matcher: ["/checkout/:path*"],
};
