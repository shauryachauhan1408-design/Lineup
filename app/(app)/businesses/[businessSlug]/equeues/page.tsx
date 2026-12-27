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
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Equeues business={business} equeues={business.equeues} />
      </div>
    </div>
  );
}
