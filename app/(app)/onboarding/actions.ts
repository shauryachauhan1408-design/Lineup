"use server";

import { getDb } from "@/db";
import { getAuthServer } from "@/lib/auth/server";
import { createSlug } from "@/lib/slug";
import { onboardBusinessInput } from "./zod";

export const onboardBusiness = async (
  _prevState: { error: string | null },
  formData: FormData,
) => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { error: "Unauthorised" };
    }
    const input = onboardBusinessInput.parse({
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      posterKey: formData.get("poster_key") as string,
      category: formData.get("category") as string,
    });

    const client = getDb();
    await client.businesses.create({
      data: {
        ...input,
        slug: createSlug(input.name),
        ownerId: session.user.id,
      },
    });
    return { error: null };
  } catch (error) {
    console.error("Error at onboardBusiness", error);
    return { error: "Internal Server Error" };
  }
};
