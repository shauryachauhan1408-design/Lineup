import type { Metadata } from "next";
import { VerifyOtp } from "./verify-otp";

export const metadata: Metadata = {
  title: "Lineup | Log in or sign up",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default async function VerifyOtpPage({
  searchParams,
}: {
  searchParams: Promise<{ email: string }>;
}) {
  const { email } = await searchParams;
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <VerifyOtp email={email} />
      </div>
    </div>
  );
}
