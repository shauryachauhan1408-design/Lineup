import type * as appSchema from "./schema/app";

export type Business = typeof appSchema.businesses.$inferSelect;
export type Equeue = typeof appSchema.equeues.$inferSelect;
export type Service = typeof appSchema.services.$inferSelect;
export type Guest = typeof appSchema.guests.$inferSelect;
