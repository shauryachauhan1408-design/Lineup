import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  return <EditEqueue service={service} equeue={equeue} />;
}
