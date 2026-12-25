import { Pool } from "@neondatabase/serverless";
import { better } from "better-drizzle";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "@/env";
import { relations } from "./relations";

const createDb = () => {
  const pool = new Pool({
    connectionString: env.DATABASE_URL,
  });
  return better(drizzle({ client: pool, relations: relations }));
};

let db: ReturnType<typeof createDb> | null = null;
export const getDb = () => {
  if (!db) {
    db = createDb();
  }
  return db;
};
