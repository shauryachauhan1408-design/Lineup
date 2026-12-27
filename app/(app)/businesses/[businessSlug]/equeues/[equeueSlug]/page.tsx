import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusiness } from "../../actions";
import { getEqueue } from "./actions";
import { Equeue } from "./equeue";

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
}: {
  params: Promise<{ businessSlug: string; equeueSlug: string }>;
}) {
  const { businessSlug, equeueSlug } = await params;
  const business = await getBusiness(businessSlug);
  const equeue = await getEqueue(equeueSlug);
  if (!business || !equeue) {
    notFound();
  }
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Equeue business={business} equeue={equeue} />
      </div>
    </div>
  );
}
