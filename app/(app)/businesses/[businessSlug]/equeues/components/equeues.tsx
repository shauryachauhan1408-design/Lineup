"use client";

import { PlusIcon, SignOutIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { AppPagination } from "@/app/(app)/components/app-pagination";
import { EmptyState } from "@/app/(app)/components/empty-state";
import { GoBack } from "@/app/(app)/components/go-back";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { Business, Equeue } from "@/db/types";
import { env } from "@/env";
import { getAuthClient } from "@/lib/auth/client";

export function Equeues({
  business,
  equeues,
  isOwner,
}: {
  business: Business;
  equeues: Equeue[];
  isOwner: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const handleSignout = () => {
    startTransition(async () => {
      await getAuthClient().signOut();
      router.refresh();
    });
  };
  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-12">
          <header className="w-full max-w-4xl flex flex-col items-start gap-2">
            <div className="w-full flex items-center justify-between">
              <h2 className="text-xl tracking-tight text-balance">
                <GoBack />
                {business.name}
              </h2>
              {isOwner && (
                <div className="flex justify-center items-center">
                  <Button variant="secondary" onClick={handleSignout}>
                    {pending ? (
                      <>
                        <Spinner />
                        Signing Out
                      </>
                    ) : (
                      <>
                        <SignOutIcon />
                        Signout
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() =>
                      router.push(`/businesses/${business.slug}/equeues/new`)
                    }
                  >
                    <PlusIcon /> Create
                  </Button>
                </div>
              )}
            </div>
            <span className="font-medium text-foreground">
              <Badge variant="outline">{business.category}</Badge>
            </span>
            <p className="text-md font-medium text-pretty text-muted-foreground line-clamp-2 leading-relaxed">
              {business.description}
            </p>
          </header>
          <div className="grid w-full max-w-4xl gap-6 grid-cols-1 md:grid-cols-3">
            {equeues.length === 0 ? (
              <div className="col-span-3">
                <EmptyState
                  title="No Equeues Found"
                  description="There are no e-queues. You can create new e-queues by clicking below "
                  btnTxt="Create"
                  onClick={() =>
                    router.push(`/businesses/${business.slug}/equeues/new`)
                  }
                />
              </div>
            ) : (
              equeues.map((equeue) => (
                <Card
                  key={equeue.id}
                  className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0"
                >
                  <Link
                    href={`/businesses/${business.slug}/equeues/${equeue.slug}`}
                    aria-hidden="true"
                    className="block aspect-video w-full overflow-hidden bg-muted"
                  >
                    <Image
                      src={`${env.NEXT_PUBLIC_IMAGE_BASE_URL}/${equeue.posterKey}`}
                      alt={equeue.name}
                      className="h-full w-full object-cover object-center transition-opacity duration-300 hover:opacity-90"
                      width={36}
                      height={36}
                      unoptimized
                    />
                  </Link>
                  <CardHeader className="gap-3">
                    <h3 className="text-lg leading-snug font-semibold text-balance">
                      <Link
                        href={`/businesses/${business.slug}/equeues/${equeue.slug}`}
                        className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                      >
                        {equeue.name}
                      </Link>
                    </h3>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span className="font-medium text-foreground">
                        {equeue.isOpen ? (
                          <Badge>Open</Badge>
                        ) : (
                          <Badge variant="destructive">Closed</Badge>
                        )}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/40"
                      >
                        ·
                      </span>
                      <span className="text-muted-foreground">
                        ${equeue.charge} Per Person
                      </span>
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                      {equeue.description}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
      <AppPagination />
    </section>
  );
}
