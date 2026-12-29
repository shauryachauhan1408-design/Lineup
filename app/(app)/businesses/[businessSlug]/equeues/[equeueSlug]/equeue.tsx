"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { Business, Equeue as EqueueType } from "@/db/types";
import { env } from "@/env";

export function Equeue({ equeue }: { business: Business; equeue: EqueueType }) {
  return (
    <div className="max-w-3xl mx-auto p-2">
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
        </CardContent>
        <CardFooter>
          <Button className="w-full">
            Join
            <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
