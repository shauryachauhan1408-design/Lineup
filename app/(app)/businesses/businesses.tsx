"use client";

import type { Business } from "@/db/types";

export function Businesses({ businesses }: { businesses: Business[] }) {
  return <div>{JSON.stringify(businesses)}</div>;
}
