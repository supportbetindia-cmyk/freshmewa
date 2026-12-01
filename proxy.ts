import { auth } from "@/lib/auth/server";

// Refreshes the signed session cookie here, because page renders can't set cookies.
// Without this, every admin page load after the 5-minute cookie expiry calls Neon Auth.
export default auth.middleware({ loginUrl: "/login" });

export const config = { matcher: ["/admin/:path*"] };
