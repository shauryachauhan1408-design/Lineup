import { snakeCase } from "drizzle-orm/pg-core";
import { uuidv7 } from "uuidv7";
import { users } from "./auth";
import { businessCategory } from "./enums";

export const app = snakeCase.schema("app");

export const businesses = app.table("businesses", (t) => ({
  id: t
    .uuid()
    .notNull()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  slug: t.text().notNull(),
  posterKey: t.text(),
  name: t.text().notNull(),
  description: t.text(),
  category: businessCategory().notNull(),
  ownerId: t
    .uuid()
    .notNull()
    .references(() => users.id),
}));

export const services = app.table("services", (t) => ({
  id: t
    .uuid()
    .notNull()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  slug: t.text().notNull(),
  posterKey: t.text(),
  name: t.text().notNull(),
  description: t.text(),
  businessCategory: businessCategory().notNull(),
}));

export const equeues = app.table("equeues", (t) => ({
  id: t
    .uuid()
    .notNull()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  slug: t.text().notNull(),
  posterKey: t.text(),
  name: t.text().notNull(),
  description: t.text(),
  businessId: t
    .uuid()
    .notNull()
    .references(() => businesses.id),
  serviceId: t
    .uuid()
    .notNull()
    .references(() => services.id),
  isOpen: t.boolean().notNull().default(true),
  charge: t.numeric({ mode: "number" }).notNull().default(0),
}));

export const guests = app.table("guests", (t) => ({
  id: t
    .uuid()
    .notNull()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  visiterId: t.uuid().notNull(),
  name: t.text().notNull(),
  equeueId: t
    .uuid()
    .notNull()
    .references(() => equeues.id),
}));
