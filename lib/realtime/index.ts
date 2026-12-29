import "server-only";

import { createRealtime } from "@neon/realtime/server";
import { drizzleAdapter } from "@neon/realtime-drizzle";
import { env } from "@/env";

let realtime: ReturnType<typeof create> | undefined;
function create() {
  return createRealtime({
    secret: env.NEON_REALTIME_SECRET,
    db: env.DATABASE,
    adapter: drizzleAdapter(),
    debugMode: process.env.NODE_ENV === "development",
  });
}
export const getRealtime = () => (realtime ??= create());
