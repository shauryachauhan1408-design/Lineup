import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { getAuthServer } from "@/lib/auth/server";
import { Onboarding } from "./components/onboarding";

export const metadata: Metadata = {
  title: "Lineup | Onboarding",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default async function OnboardingPage() {
  const { data: session } = await getAuthServer().getSession();
  if (!session?.user) {
    redirect("/sign-in");
  }
  const client = getDb();
  const business = await client.businesses.findFirst({
    where: { ownerId: session.user.id },
  });
  if (business) {
    redirect(`/businesses/${business.slug}/equeues`);
  }
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Onboarding />
      </div>
    </div>
  );
}
