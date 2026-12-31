"use client";

import { ArrowRightIcon, BroadcastIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <main className="flex w-full max-w-4xl mx-auto flex-col">
      <div className="container mt-4">
        <nav className="items-center justify-between flex">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.svg"
                className="max-h-8"
                alt="Linup"
                width={32}
                height={32}
              />
              <span className="text-lg font-semibold tracking-tighter">
                Linup.
              </span>
            </Link>
          </div>
          <div className="flex gap-2">
            <ModeToggle />
            <Button
              variant="outline"
              size="sm"
              render={<Link href="/businesses" />}
              nativeButton={false}
            >
              Browse
            </Button>
            <Button
              size="sm"
              render={<Link href="/sign-in" />}
              nativeButton={false}
            >
              Get Started
            </Button>
          </div>
        </nav>
      </div>
      <section className="overflow-hidden py-48">
        <div className="container mx-auto">
          <div className="flex flex-col gap-5">
            <div className="relative isolate flex flex-col gap-5">
              <div
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 mx-auto size-200 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border mask-[linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] p-16 [-webkit-mask-image:linear-gradient(to_top,transparent,transparent,white,white,white,transparent,transparent)] md:size-325 md:p-32"
              >
                <div className="size-full rounded-full border border-border p-16 md:p-32">
                  <div className="size-full rounded-full border border-border" />
                </div>
              </div>
              <span className="mx-auto flex size-16 items-center justify-center rounded-full border md:size-20">
                <BroadcastIcon />
              </span>
              <h1 className="mx-auto max-w-xl text-center text-4xl font-semibold tracking-tight text-pretty md:text-5xl lg:max-w-3xl lg:text-6xl">
                Manage waitlists and live queues in real time
              </h1>
              <p className="mx-auto max-w-5xl text-center text-lg text-balance text-muted-foreground md:text-xl">
                The smart queue app for salons, clinics, and walk-in businesses.
                Keep customers updated, reduce wait times, and run smoothly.
              </p>
              <div className="flex flex-col items-center gap-3 pt-3 pb-12">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  render={<Link href="/sign-in" />}
                  nativeButton={false}
                >
                  Get Started
                  <ArrowRightIcon className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16 lg:py-32">
        <div className="container mx-auto">
          <div className="mx-auto flex w-full flex-col gap-16 overflow-hidden rounded-lg bg-accent p-8 md:rounded-xl lg:flex-row lg:items-center lg:p-12">
            <div className="flex flex-1 flex-col gap-3 md:gap-4 lg:gap-6">
              <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
                Start managing with Linup today
              </h2>
              <p className="max-w-xl text-muted-foreground lg:text-lg">
                "Managing e-queues for your guests is easy with Lineup"
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Button
                size="lg"
                render={<Link href="/sign-in" />}
                nativeButton={false}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
