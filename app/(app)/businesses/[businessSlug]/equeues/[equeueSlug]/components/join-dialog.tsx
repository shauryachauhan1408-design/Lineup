"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { joinQueue } from "../actions";

export function JoinDialog({ equeueId }: { equeueId: string }) {
  const [state, formAction, pending] = useActionState(joinQueue, null);
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="secondary">
            <PlusIcon />
            Join
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm" showCloseButton={false}>
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle className="text-xl">Join Queue</DialogTitle>
            <DialogDescription>
              You can join the queue and watch your progress.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="mt-4">
            <Field>
              <Input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                required
              />
            </Field>
            <Field>
              {state?.error && <p className="text-rose-500">{state.error}</p>}
            </Field>
            <input hidden name="equeue_id" value={equeueId} readOnly />
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Close</Button>} />
            <Button type="submit" disabled={pending}>
              {pending ? (
                <>
                  <Spinner /> <span>Joining...</span>
                </>
              ) : (
                <span>Join</span>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
