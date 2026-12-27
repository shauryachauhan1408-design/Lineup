"use server";
import { PAGE_SIZE } from "@/constants";
import { getDb } from "@/db";

export const getBusinessEqueues = async (
  businessSlug: string,
  page: number = 1,
) => {
  try {
    const client = getDb();
    const business = await client.businesses.findFirst({
      where: { slug: businessSlug },
    });
    if (!business) {
      return null;
    }
    const equeues = await client.equeues.findMany({
      where: { businessId: business.id },
      orderBy: { id: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    });
    return {
      ...business,
      equeues,
    };
  } catch (error) {
    console.error("Error at getBusinessEqueues", error);
    return null;
  }
};

export const searchServices = async (query: string) => {
  try {
    const client = getDb();
    const services = await client.services.findMany({
      where: {
        name: {
          startsWith: query,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        name: true,
      },
      take: 5,
      orderBy: {
        name: "asc",
      },
    });
    return services;
  } catch (error) {
    console.error("Error at searchServices", error);
    return [];
  }
};
