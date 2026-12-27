"use server";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { getAuthServer } from "@/lib/auth/server";
import { createSlug } from "@/lib/slug";
import { editEqueueInput } from "./zod";

export const deleteEqueue = async (
  id: string,
): Promise<{ error: string } | null> => {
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
    const equeue = await client.equeues.findFirst({
      where: { id, businessId: business.id },
    });
    if (!equeue) {
      return { error: "Equeue not found" };
    }
    await client.equeues.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    console.error("Error at deleteEqueue", error);
    return { error: "Internal Server Error" };
  }
  redirect(`/businesses/${business.slug}/equeues`);
};

export const editEqueue = async (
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
    const {
      name,
      description,
      posterKey,
      charge,
      serviceId,
      equeueId,
      isOpen,
    } = editEqueueInput.parse({
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      posterKey: formData.get("poster_key") as string,
      charge: formData.get("charge") as string,
      serviceId: formData.get("service_id") as string,
      equeueId: formData.get("equeue_id") as string,
      isOpen: Number(formData.get("is_open") as string),
    });
    const equeue = await client.equeues.findFirst({
      where: { id: equeueId, businessId: business.id },
    });
    if (!equeue) {
      return { error: "Equeue not found" };
    }
    let slug = equeue.slug;
    if (equeue.name !== name) {
      slug = createSlug(name);
    }
    await client.equeues.update({
      data: {
        name,
        description,
        posterKey,
        charge,
        isOpen,
        serviceId,
        slug,
      },
      where: {
        id: equeueId,
      },
    });
  } catch (error) {
    console.error("Error at editEqueue", error);
    return { error: "Internal Server Error" };
  }
  redirect(`/businesses/${business.slug}/equeues`);
};
