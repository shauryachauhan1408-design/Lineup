import "server-only";

import { asc, eq } from "drizzle-orm";
import { getRealtimeDb } from "@/db/realtime";
import { guests } from "@/db/schema/app";
import { getRealtime } from ".";

function guestsQuery(equeueId: string, page: number) {
  return getRealtimeDb()
    .select({
      id: guests.id,
      name: guests.name,
      visiter_id: guests.visiterId,
      equeue_id: guests.equeueId,
    })
    .from(guests)
    .where(eq(guests.equeueId, equeueId))
    .orderBy(asc(guests.id))
    .limit(5)
    .offset((page - 1) * 5);
}

export type GuestRow = Awaited<ReturnType<typeof guestsQuery>>[number];
export const sealGuests = (equeueId: string, page: number) =>
  getRealtime().query(guestsQuery(equeueId, page)).seal();
