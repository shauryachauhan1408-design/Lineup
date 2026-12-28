"use client";

import { useFiles } from "files-sdk/react";
import { useActionState, useState } from "react";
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
    <div className="flex flex-col gap-6">
      <form action={formAction}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-xl font-bold">Create new equeue</h1>
          </div>
          <Field>
            <FieldLabel htmlFor="poster">Poster</FieldLabel>
            <Upload
              onFileChange={(file) => {
                file?.file instanceof File &&
                  files.upload(file.file).then((p) => setPosterKey(p.key));
              }}
            />
          </Field>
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
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <Textarea
              id="description"
              name="description"
              placeholder="Tell guests what you do, or share any quick waiting instructions..."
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
          <Field>
            {state?.error && <p className="text-rose-500">{state.error}</p>}
          </Field>
          <Field>
            <Button type="submit" disabled={pending}>
              {pending ? (
                <>
                  <Spinner /> <span>Creating...</span>
                </>
              ) : (
                <span>Create</span>
              )}
            </Button>
          </Field>
        </FieldGroup>
        <input hidden name="poster_key" value={posterKey} readOnly />
      </form>
    </div>
  );
}
