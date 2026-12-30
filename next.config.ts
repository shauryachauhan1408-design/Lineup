import "./env";
import type { NextConfig } from "next";
import { env } from "./env";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: new URL(env.AWS_ENDPOINT_URL_S3).hostname,
      },
    ],
    dangerouslyAllowLocalIP: true,
  },
  serverExternalPackages: ["@neondatabase/serverless", "drizzle-orm"],
};

export default nextConfig;
