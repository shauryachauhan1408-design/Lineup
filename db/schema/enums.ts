import { snakeCase } from "drizzle-orm/pg-core";
import { BUSINESS_CATEGORIES } from "@/constants";

const app = snakeCase.schema("app");

export const businessCategory = app.enum("category", BUSINESS_CATEGORIES);
