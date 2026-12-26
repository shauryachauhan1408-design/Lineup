import { z } from "zod/v4";
import { BUSINESS_CATEGORIES } from "@/constants";

export const updateBusinessInput = z.object({
  name: z.string().trim().min(1, { error: "Name is required" }),
  description: z.string().trim().optional(),
  posterKey: z.string().optional(),
  category: z.enum(BUSINESS_CATEGORIES, { error: "Please select a category." }),
  businessId: z.uuid(),
});
