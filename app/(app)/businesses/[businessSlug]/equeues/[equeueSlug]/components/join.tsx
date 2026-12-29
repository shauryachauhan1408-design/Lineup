"use client";
import { createRealtimeClient } from "@neon/realtime/client";
import type { SealedLiveQuery } from "@neon/realtime/server";
import { RealtimeProvider } from "@neon/realtime-react";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { env } from "@/env";
import type { GuestRow } from "@/lib/realtime/guests";
import { joinQueue } from "../actions";
import { LiveGuests } from "./live-guests";

export function Join({
  sealedQuery,
  equeueId,
  isOwner,
}: {
  sealedQuery: SealedLiveQuery<GuestRow>;
  equeueId: string;
  isOwner: boolean;
}) {
  const [client] = useState(() =>
    createRealtimeClient({
      url: env.NEXT_PUBLIC_NEON_REALTIME_WSS_URL,
    }),
  );
  const [state, formAction, pending] = useActionState(joinQueue, null);

  return (
    <div className="w-full mt-4 col-span-6">
      <div className="flex flex-col gap-6 ">
        <form action={formAction}>
          <FieldGroup>
            {!isOwner && (
              <>
                <Field>
                  <FieldLabel htmlFor="name">Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    required
                  />
                </Field>
                <Field>
                  {state?.error && (
                    <p className="text-rose-500">{state.error}</p>
                  )}
                </Field>

                <Field>
                  <Button type="submit" disabled={pending}>
                    {pending ? (
                      <>
                        <Spinner /> <span>Joining...</span>
                      </>
                    ) : (
                      <span>Join</span>
                    )}
                  </Button>
                </Field>
              </>
            )}
            <RealtimeProvider client={client}>
              <LiveGuests
                isOwner={isOwner}
                sealedQuery={sealedQuery}
                equeueId={equeueId}
              />
            </RealtimeProvider>
          </FieldGroup>
          <input hidden name="equeue_id" value={equeueId} readOnly />
        </form>
      </div>
    </div>
  );
}
