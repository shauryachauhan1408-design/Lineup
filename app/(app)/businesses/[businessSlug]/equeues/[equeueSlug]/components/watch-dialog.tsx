"use client";

import {
  createRealtimeClient,
  type SealedLiveQuery,
} from "@neon/realtime/client";
import { RealtimeProvider } from "@neon/realtime-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { env } from "@/env";
import type { GuestRow } from "@/lib/realtime/guests";
import { LiveGuests } from "./live-guests";

export function WatchDialog({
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
  const [client] = useState(() =>
    createRealtimeClient({
      url: env.NEXT_PUBLIC_NEON_REALTIME_WSS_URL,
    }),
  );
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Live
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-xl">Live Guests</DialogTitle>
          <DialogDescription>
            You're looking at the guests in the queue in realtime.
          </DialogDescription>
        </DialogHeader>
        <RealtimeProvider client={client}>
          <LiveGuests
            sealedQuery={sealedQuery}
            equeueId={equeueId}
            isOwner={isOwner}
            page={page}
          />
        </RealtimeProvider>
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Close</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
