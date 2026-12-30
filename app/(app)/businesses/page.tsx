import type { Metadata } from "next";
import { getBusinesses } from "./actions";
import { Businesses } from "./businesses";

export const metadata: Metadata = {
  title: "Lineup | Browse Businesses",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default async function BusinessesPage({
  searchParams,
}: {
  searchParams: Promise<{ page: number }>;
}) {
  const { page = 1 } = await searchParams;
  const businesses = await getBusinesses(page);
  return <Businesses businesses={businesses} />;
}
