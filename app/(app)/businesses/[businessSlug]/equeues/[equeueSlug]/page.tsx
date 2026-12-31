import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAuthServer } from "@/lib/auth/server";
import { sealGuests } from "@/lib/realtime/guests";
import { getBusiness } from "../../actions";
import { getEqueue } from "./actions";
import { Equeue } from "./components/equeue";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ businessSlug: string; equeueSlug: string }>;
}): Promise<Metadata> {
  const { businessSlug, equeueSlug } = await params;
  const business = await getBusiness(businessSlug);
  const equeue = await getEqueue(equeueSlug);
  if (!business || !equeue) {
    return {
      title: "Lineup",
      description: "Managing e-queues for your guests is easy with Lineup",
    };
  }
  return {
    title: `${business.name} | ${equeue.name}`,
    description: equeue.description,
  };
}

export default async function EqueuePage({
  params,
  searchParams,
}: {
  params: Promise<{ businessSlug: string; equeueSlug: string }>;
  searchParams: Promise<{ page: number }>;
}) {
  const { businessSlug, equeueSlug } = await params;
  const { page = 1 } = await searchParams;
  const business = await getBusiness(businessSlug);
  const { data: session } = await getAuthServer().getSession();
  const equeue = await getEqueue(equeueSlug);
  if (!business || !equeue) {
    notFound();
  }
  const sealedQuery = await sealGuests(equeue.id, page);
  return (
    <Equeue
      isOwner={session?.user.id === business.ownerId}
      business={business}
      equeue={equeue}
      sealedQuery={sealedQuery}
      page={page}
    />
  );
}
