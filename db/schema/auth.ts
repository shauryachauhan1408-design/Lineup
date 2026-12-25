import { pgSchema } from "drizzle-orm/pg-core";

export const auth = pgSchema("neon_auth");

export const users = auth.table("user", (t) => ({
  id: t.uuid().notNull().primaryKey(),
}));
