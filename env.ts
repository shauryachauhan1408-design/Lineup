import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod/v4";

export const env = createEnv({
  server: {
    NEON_AUTH_BASE_URL: z.url(),
    NEON_AUTH_COOKIE_SECRET: z.string().min(32),
    DATABASE_URL: z.url(),
    DATABASE_URL_UNPOOLED: z.url(),
  },
  experimental__runtimeEnv: {},
});
