import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthServer } from "@/lib/auth/server";
import { Signin } from "./signin";

export const metadata: Metadata = {
  title: "Lineup | Log in or sign up",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default async function LoginOrSignupPage() {
  const { data: session } = await getAuthServer().getSession();
  if (session?.user) {
    redirect("/onboarding");
  }
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Signin />
      </div>
    </div>
  );
}
