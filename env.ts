import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod/v4";

export const env = createEnv({
  server: {
    NEON_AUTH_BASE_URL: z.url(),
    NEON_AUTH_COOKIE_SECRET: z.string().min(44),
    DATABASE_URL: z.url(),
    DATABASE_URL_UNPOOLED: z.url(),
    AWS_ENDPOINT_URL_S3: z.url(),
    AWS_ACCESS_KEY_ID: z.string(),
    AWS_SECRET_ACCESS_KEY: z.string(),
    AWS_REGION: z.string(),
    S3_BUCKET: z.string(),
    NEON_REALTIME_URL: z.url(),
    NEON_REALTIME_SECRET: z.string(),
    DATABASE: z.string(),
  },
  client: {
    NEXT_PUBLIC_IMAGE_BASE_URL: z.url(),
    NEXT_PUBLIC_NEON_REALTIME_WSS_URL: z.url(),
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_IMAGE_BASE_URL: process.env.NEXT_PUBLIC_IMAGE_BASE_URL,
    NEXT_PUBLIC_NEON_REALTIME_WSS_URL:
      process.env.NEXT_PUBLIC_NEON_REALTIME_WSS_URL,
  },
});
