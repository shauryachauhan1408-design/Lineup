"use client";

import { TrashIcon } from "@phosphor-icons/react";
import { useFiles } from "files-sdk/react";
import { useActionState, useState, useTransition } from "react";
import { toast } from "sonner";
import { GoBack } from "@/app/(app)/components/go-back";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "@/components/upload";
import type { Equeue } from "@/db/types";
import { env } from "@/env";
import { ServiceSelect } from "../../components/service-select";
import { deleteEqueue, editEqueue } from "./actions";

export function EditEqueue({
  equeue,
  service,
}: {
  equeue: Equeue;
  service: { id: string; name: string };
}) {
  const [state, formAction, pending] = useActionState(editEqueue, null);
  const [deletePending, startDeleteTransition] = useTransition();
  const [posterKey, setPosterKey] = useState(equeue.posterKey ?? "");
  const [isOpen, setIsOpen] = useState(equeue.isOpen);
  const files = useFiles({ endpoint: "/api/files" });

  const handleDelete = () => {
    startDeleteTransition(async () => {
      const { error } = await deleteEqueue(equeue.id);
      if (error) {
        toast.error(error);
      }
    });
  };
  return (
    <section className="py-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-12">
          <header className="w-full max-w-4xl flex flex-col items-start gap-2">
            <div className="w-full flex items-center justify-between">
              <h2 className="text-xl tracking-tight text-balance">
                <GoBack />
                Edit e-queue
              </h2>
            </div>
          </header>
          <div className="grid w-full max-w-4xl">
            <form action={formAction}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="poster">Poster</FieldLabel>
                  <Upload
                    onFileChange={(file) => {
                      file?.file instanceof File &&
                        files
                          .upload(file.file)
                          .then((p) => setPosterKey(p.key));
                    }}
                    defaultAvatar={
                      equeue.posterKey
                        ? `${env.NEXT_PUBLIC_IMAGE_BASE_URL}/${equeue.posterKey}`
                        : undefined
                    }
                  />
                </Field>
                <FieldGroup className="grid grid-cols-1 md:grid-cols-3">
                  <Field>
                    <FieldLabel htmlFor="name">Name</FieldLabel>
                    <Input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Shaving Queue"
                      defaultValue={equeue.name}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="charge">Charge</FieldLabel>
                    <Input
                      id="charge"
                      type="number"
                      name="charge"
                      placeholder="19"
                      min={0}
                      required
                      defaultValue={equeue.charge}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="service">Service</FieldLabel>
                    <ServiceSelect defaultValue={service} />
                  </Field>
                </FieldGroup>
                <Field>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Tell guests what you do, or share any quick waiting instructions..."
                    defaultValue={equeue.description ?? ""}
                  />
                </Field>

                <Field>
                  {state?.error && (
                    <p className="text-rose-500">{state.error}</p>
                  )}
                </Field>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="is_open"
                      checked={isOpen}
                      onCheckedChange={(open) => setIsOpen(open)}
                    />
                    <Label htmlFor="is_open">Open</Label>
                  </div>
                  <div className="flex gap-2 justify-center items-center">
                    <Button
                      variant="destructive"
                      onClick={handleDelete}
                      disabled={deletePending}
                    >
                      {deletePending ? (
                        <>
                          <Spinner /> <span>Deleting...</span>
                        </>
                      ) : (
                        <>
                          <TrashIcon />
                          Delete
                        </>
                      )}
                    </Button>
                    <Button type="submit" disabled={pending}>
                      {pending ? (
                        <>
                          <Spinner /> <span>Submitting...</span>
                        </>
                      ) : (
                        <>Submit</>
                      )}
                    </Button>
                  </div>
                </div>
              </FieldGroup>
              <input hidden name="poster_key" value={posterKey} readOnly />
              <input hidden name="is_open" value={isOpen ? 1 : 0} readOnly />
              <input hidden name="equeue_id" value={equeue.id} readOnly />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
