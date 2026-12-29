"use client";

import type { SealedLiveQuery } from "@neon/realtime/client";
import { useLiveQuery } from "@neon/realtime-react";
import { UserIcon, XIcon } from "@phosphor-icons/react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import type { GuestRow } from "@/lib/realtime/guests";

export function LiveGuests({
  sealedQuery,
  equeueId,
}: {
  sealedQuery: SealedLiveQuery<GuestRow>;
  equeueId: string;
}) {
  const { data: guests } = useLiveQuery(sealedQuery, {
    async refreshQuery() {
      const res = await fetch("/api/guests/live-query", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ equeueId }),
      });
      return res.json();
    },
  });
  if (!guests) {
    return <div className="text-center">Loading...</div>;
  }
  return (
    <div className="text-center gap-2">
      <span className="text-xl m-2 mx-auto">
        You'll behind <span className="font-semibold">{guests.length} </span>
        guests in the queue.
      </span>
      {guests.length === 0 ? (
        <div></div>
      ) : (
        guests.map((guest) => (
          <Attachment className="w-full" key={guest.id}>
            <AttachmentMedia>
              <UserIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{guest.name}</AttachmentTitle>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove message-renderer.tsx">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        ))
      )}
    </div>
  );
}
