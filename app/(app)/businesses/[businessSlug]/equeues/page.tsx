import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAuthServer } from "@/lib/auth/server";
import { getBusinessEqueues } from "./actions";
import { Equeues } from "./components/equeues";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ businessSlug: string }>;
}): Promise<Metadata> {
  const { businessSlug } = await params;
  const business = await getBusinessEqueues(businessSlug);
  if (!business) {
    return {
      title: "Lineup",
      description: "Managing e-queues for your guests is easy with Lineup",
    };
  }
  return {
    title: `${business.name} | Equeues`,
    description: business.description,
  };
}

export default async function EqueuesPage({
  params,
}: {
  params: Promise<{ businessSlug: string }>;
}) {
  const { businessSlug } = await params;
  const business = await getBusinessEqueues(businessSlug);
  const { data: session } = await getAuthServer().getSession();

  if (!business) {
    notFound();
  }
  return (
    <Equeues
      isOwner={session?.user.id === business.ownerId}
      business={business}
      equeues={business.equeues}
    />
  );
}
