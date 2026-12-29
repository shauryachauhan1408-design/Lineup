"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function GoBack({ pageTitle }: { pageTitle: string }) {
  const router = useRouter();
  return (
    <div className="w-full m-4 mx-auto">
      <ButtonGroup>
        <ButtonGroup className="hidden sm:flex">
          <Button
            variant="outline"
            size="icon"
            aria-label="Go Back"
            onClick={() => router.back()}
          >
            <ArrowLeftIcon />
          </Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="outline">{pageTitle}</Button>
        </ButtonGroup>
      </ButtonGroup>
    </div>
  );
}
