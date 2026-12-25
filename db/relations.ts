import { defineRelations } from "drizzle-orm";
import * as appSchema from "./schema/app";

export const relations = defineRelations(appSchema, (r) => ({
  businesses: {
    equeues: r.many.equeues({
      from: r.businesses.id,
      to: r.equeues.businessId,
    }),
  },
  equeues: {
    services: r.many.services({
      from: r.equeues.serviceId,
      to: r.services.id,
    }),
    business: r.one.businesses({
      from: r.equeues.businessId,
      to: r.businesses.id,
    }),
    guests: r.many.guests({
      from: r.equeues.id,
      to: r.guests.equeueId,
    }),
  },
  guests: {
    equeue: r.one.equeues({
      from: r.guests.equeueId,
      to: r.equeues.id,
    }),
  },
  services: {
    equeues: r.many.equeues({
      from: r.services.id,
      to: r.equeues.serviceId,
    }),
  },
}));
