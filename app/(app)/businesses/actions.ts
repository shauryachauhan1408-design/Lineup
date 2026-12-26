"use server";

import { PAGE_SIZE } from "@/constants";
import { getDb } from "@/db";

export const getBusinesses = async (page: number = 1) => {
  try {
    const client = getDb();
    const businesses = await client.businesses.findMany({
      orderBy: { id: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return businesses;
  } catch (error) {
    console.error("Error at getBusinesses", error);
    return [];
  }
};
