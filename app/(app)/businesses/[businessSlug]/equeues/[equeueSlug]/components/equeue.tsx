"use client";

import type { SealedLiveQuery } from "@neon/realtime/client";
import { PencilIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { GoBack } from "@/app/(app)/components/go-back";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { Business, Equeue as EqueueType } from "@/db/types";
import { env } from "@/env";
import type { GuestRow } from "@/lib/realtime/guests";
import { JoinDialog } from "./join-dialog";
import { ShareDialog } from "./share";
import { WatchDialog } from "./watch-dialog";

export function Equeue({
  business,
  equeue,
  sealedQuery,
  isOwner,
  page,
}: {
  business: Business;
  equeue: EqueueType;
  sealedQuery: SealedLiveQuery<GuestRow>;
  isOwner: boolean;
  page: number;
}) {
  const router = useRouter();
  const [shareUrl, setShareUrl] = useState("");
  useEffect(() => {
    setShareUrl(
      `${window.location.origin}/businesses/${business.slug}/equeues/${equeue.slug}`,
    );
  });
  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-12">
          <header className="w-full max-w-4xl flex flex-col items-start gap-2">
            <div className="w-full flex items-center justify-between">
              <h2 className="text-xl tracking-tight text-balance">
                <GoBack />
                {equeue.name}
              </h2>
              <ButtonGroup>
                <ShareDialog shareUrl={shareUrl} />
                <WatchDialog
                  sealedQuery={sealedQuery}
                  equeueId={equeue.id}
                  isOwner={isOwner}
                  page={page}
                />
                {isOwner ? (
                  <Button
                    variant="secondary"
                    onClick={() =>
                      router.push(
                        `/businesses/${business.slug}/equeues/${equeue.slug}/edit`,
                      )
                    }
                  >
                    <PencilIcon /> Edit
                  </Button>
                ) : (
                  <JoinDialog equeueId={equeue.id} />
                )}
              </ButtonGroup>
            </div>
            <span className="font-medium text-foreground">
              {equeue.isOpen ? (
                <Badge>Open</Badge>
              ) : (
                <Badge variant="destructive">Closed</Badge>
              )}
            </span>
            <p className="text-md font-medium text-pretty text-muted-foreground line-clamp-2 leading-relaxed">
              {equeue.description}
            </p>
          </header>
          <div
            aria-hidden="true"
            className="block aspect-video w-full max-w-4xl overflow-hidden bg-muted"
          >
            <Image
              src={`${env.NEXT_PUBLIC_IMAGE_BASE_URL}/${equeue.posterKey}`}
              alt={equeue.name}
              className="h-full w-full object-cover object-center transition-opacity duration-300 hover:opacity-90"
              width={36}
              height={36}
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
