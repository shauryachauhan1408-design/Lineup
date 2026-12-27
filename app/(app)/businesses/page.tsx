import type { Metadata } from "next";
import { getBusinesses } from "./actions";
import { Businesses } from "./businesses";

export const metadata: Metadata = {
  title: "Lineup | Browse Businesses",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default async function BusinessesPage() {
  const businesses = await getBusinesses();
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Businesses businesses={businesses} />
      </div>
    </div>
  );
}
