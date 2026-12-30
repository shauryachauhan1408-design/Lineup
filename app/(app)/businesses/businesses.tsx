"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Business } from "@/db/types";
import { env } from "@/env";
import { AppPagination } from "../components/app-pagination";
import { EmptyState } from "../components/empty-state";

export function Businesses({ businesses }: { businesses: Business[] }) {
  const router = useRouter();
  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-12">
          <header className="w-full max-w-4xl flex flex-col items-start gap-2">
            <h2 className="text-xl tracking-tight text-balance">Businesses</h2>
            <p className="text-md font-medium text-pretty text-muted-foreground">
              Browse businesses accross the platform
            </p>
          </header>
          <div className="grid w-full max-w-4xl gap-6 grid-cols-1 md:grid-cols-3">
            {businesses.length === 0 ? (
              <div className="col-span-3">
                <EmptyState
                  title="No Businesses Found"
                  description="There are no businesses. You can onboard your business. Click below "
                  btnTxt="Onboard"
                  onClick={() => router.push("/onboarding")}
                />
              </div>
            ) : (
              businesses.map((business) => (
                <Card
                  key={business.id}
                  className="grid grid-rows-[auto_auto_1fr_auto] overflow-hidden pt-0"
                >
                  <Link
                    href={`/businesses/${business.slug}/equeues/`}
                    aria-hidden="true"
                    className="block aspect-video w-full overflow-hidden bg-muted"
                  >
                    <Image
                      src={`${env.NEXT_PUBLIC_IMAGE_BASE_URL}/${business.posterKey}`}
                      alt={business.name}
                      className="h-full w-full object-cover object-center transition-opacity duration-300 hover:opacity-90"
                      width={36}
                      height={36}
                      unoptimized
                    />
                  </Link>
                  <CardHeader className="gap-3">
                    <h3 className="text-lg leading-snug font-semibold text-balance">
                      <Link
                        href={`/businesses/${business.slug}/equeues`}
                        className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                      >
                        {business.name}
                      </Link>
                    </h3>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span className="font-medium text-foreground">
                        <Badge>{business.category}</Badge>
                      </span>
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                      {business.description}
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
