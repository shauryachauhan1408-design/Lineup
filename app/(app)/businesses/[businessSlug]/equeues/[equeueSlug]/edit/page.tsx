import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GoBack } from "@/app/(app)/components/go-back";
import { getDb } from "@/db";
import { getEqueue } from "../actions";
import { EditEqueue } from "./edit-equeue";

export const metadata: Metadata = {
  title: "Lineup | Edit Equeue",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default async function EditEqueuePage({
  params,
}: {
  params: Promise<{ equeueSlug: string }>;
}) {
  const { equeueSlug } = await params;
  const equeue = await getEqueue(equeueSlug);
  if (!equeue) {
    notFound();
  }
  const service = await getDb().services.findFirst({
    where: { id: equeue.serviceId },
    select: { id: true, name: true },
  });
  if (!service) {
    notFound();
  }
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <GoBack pageTitle="Edit Equeue" />
      <div className="w-full max-w-sm">
        <EditEqueue service={service} equeue={equeue} />
      </div>
    </div>
  );
}
