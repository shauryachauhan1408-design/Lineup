"use client";

import { AuthApiError } from "@neon/auth";
import { cn } from "cn";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getAuthClient } from "@/lib/auth/client";

export function Signup({ className, ...props }: React.ComponentProps<"div">) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();
  const handleContinue = async () => {
    if (!email.trim() || !name.trim() || !password.trim()) {
      return;
    }
    try {
      setIsPending(true);
      await getAuthClient().signUp.email({
        email: email.trim(),
        password: password.trim(),
        name: name.trim(),
      });
      router.push("/onboarding");
    } catch (error) {
      if (error instanceof AuthApiError) {
        toast.error(error.message);
        return;
      }
      toast.error("Something went wrong");
    } finally {
      setIsPending(false);
    }
  };
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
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
          <h1 className="text-xl font-bold">Welcome to Linup.</h1>
          <FieldDescription>
            Managing e-queues for your guests is easy with Lineup
          </FieldDescription>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            required
            onChange={(e) => setName(e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Email</FieldLabel>
          <Input
            id="password"
            type="password"
            placeholder="********"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Field>
          <Button onClick={handleContinue} disabled={isPending}>
            {isPending ? (
              <>
                <Spinner /> <span>Continuing</span>
              </>
            ) : (
              <span>Continue</span>
            )}
          </Button>
        </Field>
        <FieldSeparator>Or</FieldSeparator>
        <Field>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button variant="outline" type="button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-label="Google icon"
                  >
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Continue with Google
                </Button>
              }
            />
            <TooltipContent>
              <p>Coming Soon!</p>
            </TooltipContent>
          </Tooltip>
        </Field>
      </FieldGroup>
      <FieldDescription className="px-6 text-center">
        Already have an account? <a href="/sign-in">Signin</a>.
      </FieldDescription>
    </div>
  );
}
