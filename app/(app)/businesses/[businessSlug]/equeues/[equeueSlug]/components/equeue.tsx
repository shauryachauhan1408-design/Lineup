"use client";

import type { SealedLiveQuery } from "@neon/realtime/client";
import { PencilIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { GoBack } from "@/app/(app)/components/go-back";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Business, Equeue as EqueueType } from "@/db/types";
import { env } from "@/env";
import type { GuestRow } from "@/lib/realtime/guests";
import { Join } from "./join";

export function Equeue({
  business,
  equeue,
  sealedQuery,
  isOwner,
}: {
  business: Business;
  equeue: EqueueType;
  sealedQuery: SealedLiveQuery<GuestRow>;
  isOwner: boolean;
}) {
  const router = useRouter();
  return (
    <div className="max-w-xl mx-auto p-2">
      <div className="flex justify-center items-center">
        <GoBack pageTitle="Join Equeue" />
        {isOwner && (
          <Button
            onClick={() =>
              router.push(
                `/businesses/${business.slug}/equeues/${equeue.slug}/edit`,
              )
            }
          >
            <PencilIcon /> Edit
          </Button>
        )}
      </div>
      <Card
        key={equeue.id}
        className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0"
      >
        <div
          aria-hidden="true"
          className="block aspect-video w-full overflow-hidden bg-muted"
        >
          <Image
            src={`${env.NEXT_PUBLIC_IMAGE_BASE_URL}/${equeue.posterKey}`}
            alt={equeue.name}
            className="h-full w-full object-cover object-center transition-opacity duration-300 hover:opacity-90"
            width={36}
            height={36}
          />
        </div>
        <CardHeader className="gap-3">
          <h3 className="text-lg leading-snug font-semibold text-balance">
            {equeue.name}
          </h3>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span className="font-medium text-foreground">
              {equeue.isOpen ? (
                <Badge>Open</Badge>
              ) : (
                <Badge variant="destructive">Closed</Badge>
              )}
            </span>
            <span aria-hidden="true" className="text-muted-foreground/40">
              ·
            </span>
            <span className="text-muted-foreground">
              ${equeue.charge} Per Person
            </span>
          </p>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
            {equeue.description}
          </p>
          <Join
            isOwner={isOwner}
            sealedQuery={sealedQuery}
            equeueId={equeue.id}
          />
        </CardContent>
      </Card>
    </div>
  );
}
