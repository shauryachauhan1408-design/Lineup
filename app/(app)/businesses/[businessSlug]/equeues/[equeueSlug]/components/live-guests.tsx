"use client";

import type { SealedLiveQuery } from "@neon/realtime/client";
import { useLiveQuery } from "@neon/realtime-react";
import { CheckIcon, UserIcon } from "@phosphor-icons/react";
import { useTransition } from "react";
import { toast } from "sonner";
import { AppPagination } from "@/app/(app)/components/app-pagination";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import type { GuestRow } from "@/lib/realtime/guests";
import { removeFromQueue } from "../actions";

export function LiveGuests({
  sealedQuery,
  equeueId,
  isOwner,
  page,
}: {
  sealedQuery: SealedLiveQuery<GuestRow>;
  equeueId: string;
  isOwner: boolean;
  page: number;
}) {
  const [_pending, startTransition] = useTransition();
  const handleRemove = (equeueId: string, visiterId: string) => {
    startTransition(async () => {
      const { error } = await removeFromQueue(equeueId, visiterId);
      if (error) {
        toast.error(error);
        return;
      }
    });
  };
  const { data: guests } = useLiveQuery(sealedQuery, {
    async refreshQuery() {
      const res = await fetch("/api/guests/live-query", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ equeueId, page }),
      });
      return res.json();
    },
  });
  if (!guests) {
    return (
      <div className="flex justify-center items-center gap-2">
        <Spinner />
        Loading...
      </div>
    );
  }
  return (
    <div className="text-center gap-2">
      {guests.length === 0 ? (
        <div> No guests</div>
      ) : (
        guests.map((guest) => (
          <Attachment className="w-full" key={guest.id}>
            <AttachmentMedia>
              <Avatar>
                <AvatarFallback>
                  <UserIcon />
                </AvatarFallback>
                <AvatarBadge className="w-2 h-2 bg-red-500 animate-pulse" />
              </Avatar>
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{guest.name}</AttachmentTitle>
            </AttachmentContent>
            {isOwner && (
              <AttachmentActions>
                <AttachmentAction
                  onClick={() =>
                    handleRemove(guest.equeue_id, guest.visiter_id)
                  }
                >
                  <CheckIcon />
                </AttachmentAction>
              </AttachmentActions>
            )}
          </Attachment>
        ))
      )}
      <AppPagination />
    </div>
  );
}
