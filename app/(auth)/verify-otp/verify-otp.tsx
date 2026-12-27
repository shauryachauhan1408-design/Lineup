"use client";

import { AuthApiError } from "@neon/auth";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldDescription, FieldGroup } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { getAuthClient } from "@/lib/auth/client";

export function VerifyOtp({ email }: { email: string }) {
  const [otp, setOtp] = useState("");
  const router = useRouter();
  useEffect(() => {
    const handleOtp = async () => {
      console.log(otp);
      if (!otp.trim() || otp.trim().length < 6) {
        return;
      }
      try {
        const { error } = await getAuthClient().signIn.emailOtp({
          email: email.trim(),
          otp: otp.trim(),
        });
        if (error) {
          toast.error(error.statusText);
          return;
        }
        router.push("/onboarding");
      } catch (error) {
        if (error instanceof AuthApiError) {
          toast.error(error.message);
          return;
        }
        toast.error("Something went wrong");
      }
    };
    handleOtp();
  }, [email, otp, router]);

  const handleResend = async () => {
    try {
      const { data, error } =
        await getAuthClient().emailOtp.sendVerificationOtp({
          email: email.trim(),
          type: "sign-in",
        });
      if (!data?.success) {
        toast.error(error?.statusText);
        return;
      }
      toast.success("New code sent");
    } catch (error) {
      if (error instanceof AuthApiError) {
        toast.error(error.message);
        return;
      }
      toast.error("Something went wrong");
    }
  };
  return (
    <div className="flex flex-col items-center gap-6">
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <a href="/" className="flex flex-col items-center gap-2 font-medium">
            <div className="flex size-8 items-center justify-center rounded-md">
              <Image
                alt="Linup logo"
                src="/logo.svg"
                width={32}
                height={32}
                className="size-8"
              />
            </div>
            <span className="sr-only">Linup.</span>
          </a>
          <h1 className="text-xl font-bold">Confirm it’s you</h1>
          <FieldDescription>We sent a code to {email}.</FieldDescription>
        </div>
        <div className="mx-auto">
          <InputOTP maxLength={6} onChange={(v) => setOtp(v)}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
      </FieldGroup>
      <FieldDescription className="px-6 text-center">
        Didn’t get it?
        <Button
          onClick={handleResend}
          variant="link"
          className="mx-0 underline text-neutral-500"
        >
          Send a new code
        </Button>
      </FieldDescription>
    </div>
  );
}
