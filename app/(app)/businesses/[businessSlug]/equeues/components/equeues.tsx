"use client";

import type { Business, Equeue } from "@/db/types";

export function Equeues({
  business,
  equeues,
}: {
  business: Business;
  equeues: Equeue[];
}) {
  return (
    <div>
      <div>{JSON.stringify(business)}</div>
      <div>{JSON.stringify(equeues)}</div>
    </div>
  );
}
