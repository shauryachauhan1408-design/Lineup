"use client";

import type { Business as BusinessType } from "@/db/types";

export function Business({ business }: { business: BusinessType }) {
  return <div>{JSON.stringify(business)}</div>;
}
