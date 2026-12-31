"use server";

import { cookies } from "next/headers";
import { uuidv7 } from "uuidv7";
import { getDb } from "@/db";
import { joinQueueInput } from "./zod";

export const getEqueue = async (slug: string) => {
  try {
    const client = getDb();
    const equeue = await client.equeues.findFirst({
      where: { slug },
    });
    return equeue;
  } catch (error) {
    console.error("Error at getEqueue", error);
    return null;
  }
};

export const joinQueue = async (
  _prevState: { success: boolean; error?: string },
  formData: FormData,
) => {
  try {
    const { name, equeueId } = joinQueueInput.parse({
      name: formData.get("name") as string,
      equeueId: formData.get("equeue_id") as string,
    });
    const cookieStore = await cookies();
    let visiterId = cookieStore.get("visiter_id")?.value;

    if (!visiterId) {
      visiterId = uuidv7();
    }
    const client = getDb();
    const guest = await client.guests.findFirst({
      where: { visiterId, equeueId },
    });
    if (guest) {
      return { success: false, error: "You're already in a queue" };
    }
    await client.guests.create({
      data: {
        visiterId,
        equeueId,
        name,
      },
    });
    cookieStore.set("visiter_id", visiterId);
    return { success: true };
  } catch (error) {
    console.error("Error at joinQueue", error);
    return { success: false };
  }
};

export const removeFromQueue = async (equeueId: string, visiterId: string) => {
  try {
    const client = getDb();
    const guest = await client.guests.findFirst({
      where: { equeueId, visiterId },
    });
    if (!guest) {
      return { error: "Guest not in a queue" };
    }
    await client.guests.delete({
      where: {
        equeueId,
        visiterId,
      },
    });
    return { error: null };
  } catch (error) {
    console.error("Error at removeFromQueue", error);
    return { error: "Internal Server Error" };
  }
};
