"use client";

import { useFiles } from "files-sdk/react";
import { useActionState, useState } from "react";
import { GoBack } from "@/app/(app)/components/go-back";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "@/components/upload";
import { ServiceSelect } from "../components/service-select";
import { createEqueue } from "./actions";

export function NewEqueue() {
  const [state, formAction, pending] = useActionState(createEqueue, null);
  const [posterKey, setPosterKey] = useState("");
  const files = useFiles({ endpoint: "/api/files" });
  return (
    <section className="py-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-12">
          <header className="w-full max-w-4xl flex flex-col items-start gap-2">
            <div className="w-full flex items-center justify-between">
              <h2 className="text-xl tracking-tight text-balance">
                <GoBack />
                Create e-queue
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
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="service">Service</FieldLabel>
                    <ServiceSelect />
                  </Field>
                </FieldGroup>
                <Field>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Tell guests what you do, or share any quick waiting instructions..."
                  />
                </Field>

                <Field>
                  {state?.error && (
                    <p className="text-rose-500">{state.error}</p>
                  )}
                </Field>
                <div className="flex justify-end items-center">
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
              </FieldGroup>
              <input hidden name="poster_key" value={posterKey} readOnly />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
