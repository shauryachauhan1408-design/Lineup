import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "@/env";

const createDb = () => {
  const pool = new Pool({
    connectionString: env.DATABASE_URL,
  });
  return drizzle({ client: pool });
};

let db: ReturnType<typeof createDb> | null = null;
export const getRealtimeDb = () => {
  if (!db) {
    db = createDb();
  }
  return db;
};
