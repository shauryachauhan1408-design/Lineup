import type { Metadata } from "next";
import { Onboarding } from "./components/onboarding";

export const metadata: Metadata = {
  title: "Lineup | Onboarding",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default function OnboardingPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Onboarding />
      </div>
    </div>
  );
}
