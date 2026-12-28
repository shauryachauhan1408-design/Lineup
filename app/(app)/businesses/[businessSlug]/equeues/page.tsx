import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  if (!business) {
    notFound();
  }
  return <Equeues business={business} equeues={business.equeues} />;
}
