"use client";

import type { Business, Equeue as EqueueType } from "@/db/types";

export function Equeue({
  business,
  equeue,
}: {
  business: Business;
  equeue: EqueueType;
}) {
  return (
    <div>
      <div>{JSON.stringify(business)}</div>
      <div>{JSON.stringify(equeue)}</div>
    </div>
  );
}
