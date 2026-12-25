import { createNeonAuth } from "@neon/auth/next/server";
import { env } from "@/app/env";

let auth: ReturnType<typeof createNeonAuth> | null = null;

export const getAuthServer = () => {
  if (!auth) {
    auth = createNeonAuth({
      baseUrl: env.NEON_AUTH_BASE_URL,
      cookies: {
        secret: env.NEON_AUTH_COOKIE_SECRET,
      },
    });
  }
  return auth;
};
