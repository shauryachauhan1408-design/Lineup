"use server";

import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { getAuthServer } from "@/lib/auth/server";
import { createSlug } from "@/lib/slug";
import { createEqueueInput } from "./zod";

export const createEqueue = async (
  _prevState: { error: string } | null,
  formData: FormData,
) => {
  let business = null;
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { error: "Unauthorised" };
    }
    const client = getDb();
    business = await client.businesses.findFirst({
      where: { ownerId: session.user.id },
    });
    if (!business) {
      return { error: "Onboarding required" };
    }
    const input = createEqueueInput.parse({
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      posterKey: formData.get("poster_key") as string,
      charge: formData.get("charge") as string,
      serviceId: formData.get("service_id") as string,
    });
    await client.equeues.create({
      data: {
        ...input,
        slug: createSlug(input.name),
        businessId: business.id,
      },
    });
  } catch (error) {
    console.error("Error at createEqueue", error);
    return { error: "Internal Server Error" };
  }
  redirect(`/businesses/${business.slug}/equeues`);
};
