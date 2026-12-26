"use client";

import { useFiles } from "files-sdk/react";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "@/components/upload";
import { onboardBusiness } from "../actions";
import { CategorySelect } from "./category-select";

export function Onboarding() {
  const files = useFiles({ endpoint: "/api/files" });
  const [posterKey, setPosterKey] = useState("");
  const [state, formAction, pending] = useActionState(onboardBusiness, {
    error: null,
  });
  return (
    <div className="flex flex-col gap-6">
      <form action={formAction}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-xl font-bold">Set up your business.</h1>
            <FieldDescription>
              This is what guests will see when they join your line.
            </FieldDescription>
          </div>
          <Field>
            <Upload
              onFileChange={(file) => {
                file?.file instanceof File &&
                  files.upload(file.file).then((p) => setPosterKey(p.key));
              }}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="name">Business Name</FieldLabel>
            <Input
              id="name"
              type="text"
              name="name"
              placeholder="Acme Ltd."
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
            <FieldLabel htmlFor="description">Category</FieldLabel>
            <CategorySelect />
          </Field>
          <Field>
            {state.error && <p className="text-rose-500">{state.error}</p>}
          </Field>
          <Field>
            <Button type="submit" disabled={pending}>
              {pending ? (
                <>
                  <Spinner /> <span>Continuing</span>
                </>
              ) : (
                <span>Continue</span>
              )}
            </Button>
          </Field>
        </FieldGroup>
        <input hidden name="poster_key" value={posterKey} readOnly />
        <FieldDescription className="px-6 text-center">
          Your data is kept secure and only used to display your queue page.
        </FieldDescription>
      </form>
    </div>
  );
}
