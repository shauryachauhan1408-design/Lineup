"use server";

import { getDb } from "@/db";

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
