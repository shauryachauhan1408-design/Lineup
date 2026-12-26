"use server";

import { getDb } from "@/db";
import { getAuthServer } from "@/lib/auth/server";
import { createSlug } from "@/lib/slug";
import { updateBusinessInput } from "./zod";

export const getBusiness = async (slug: string) => {
  try {
    const client = getDb();
    const business = await client.businesses.findFirst({
      where: { slug },
    });
    return business;
  } catch (error) {
    console.error("Error at getBusiness", error);
    return null;
  }
};

export const updateBusiness = async (
  _prevState: { error?: string },
  formData: FormData,
) => {
  try {
    const { data: session } = await getAuthServer().getSession();
    if (!session?.user) {
      return { error: "Unauthorised" };
    }
    const client = getDb();
    const business = await client.businesses.findFirst({
      where: { ownerId: session.user.id },
    });
    if (!business) {
      return { error: "Onboarding required" };
    }

    const { name, description, posterKey, category, businessId } =
      updateBusinessInput.parse({
        name: formData.get("name") as string,
        description: formData.get("description") as string,
        posterKey: formData.get("poster_key") as string,
        category: formData.get("category") as string,
        businessId: formData.get("business_id") as string,
      });
    if (business.id !== businessId) {
      return { error: "You're not owner" };
    }
    let slug = business.slug;
    if (business.name !== name) {
      slug = createSlug(name);
    }
    await client.businesses.update({
      data: {
        name,
        description,
        posterKey,
        category,
        slug,
      },
      where: {
        id: business.id,
      },
    });
  } catch (error) {
    console.error("Error at updateBusiness", error);
    return { error: "Internal Server Error" };
  }
};
