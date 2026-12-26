import type { Metadata } from "next";
import { Businesses } from "./businesses";

export const metadata: Metadata = {
  title: "Lineup | Browse Businesses",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default function BusinessesPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Businesses />
      </div>
    </div>
  );
}
