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
  _prevState: { error: string } | null,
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
    const guest = await client.guests.findFirst({ where: { visiterId } });
    if (guest) {
      return { error: "You're already in a queue" };
    }
    await client.guests.create({
      data: {
        visiterId,
        equeueId,
        name,
      },
    });
    cookieStore.set("visiter_id", visiterId);
    return null;
  } catch (error) {
    console.error("Error at joinQueue", error);
    return null;
  }
};

export const leaveQueue = async (equeueId: string) => {
  try {
    const cookieStore = await cookies();
    const visiterId = cookieStore.get("visiter_id")?.value;

    if (!visiterId) {
      return { error: "You're not in a queue" };
    }
    const client = getDb();
    const guest = await client.guests.findFirst({ where: { visiterId } });
    if (!guest) {
      return { error: "You're not in a queue" };
    }
    await client.guests.delete({
      where: {
        equeueId,
        visiterId,
      },
    });
    cookieStore.set("visiter_id", visiterId);
  } catch (error) {
    console.error("Error at leaveQueue", error);
  }
};
