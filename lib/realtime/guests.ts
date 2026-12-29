import "server-only";

import { desc, eq } from "drizzle-orm";
import { getRealtimeDb } from "@/db/realtime";
import { guests } from "@/db/schema/app";
import { getRealtime } from ".";

function guestsQuery(equeueId: string) {
  return getRealtimeDb()
    .select({
      id: guests.id,
      name: guests.name,
      visiter_id: guests.visiterId,
      equeue_id: guests.equeueId,
    })
    .from(guests)
    .where(eq(guests.equeueId, equeueId))
    .orderBy(desc(guests.id));
}

export type GuestRow = Awaited<ReturnType<typeof guestsQuery>>[number];
export const sealGuests = (equeueId: string) =>
  getRealtime().query(guestsQuery(equeueId)).seal();
