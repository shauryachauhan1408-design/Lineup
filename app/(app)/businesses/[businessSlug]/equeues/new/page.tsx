import type { Metadata } from "next";
import { GoBack } from "@/app/(app)/components/go-back";
import { NewEqueue } from "./new-equeue";

export const metadata: Metadata = {
  title: "Lineup | New Equeue",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default function NewEqueuePage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <GoBack pageTitle="New Equeue" />
      <div className="w-full max-w-sm">
        <NewEqueue />
      </div>
    </div>
  );
}
