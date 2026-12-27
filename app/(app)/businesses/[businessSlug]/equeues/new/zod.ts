import { z } from "zod/v4";

export const createEqueueInput = z.object({
  name: z.string().trim().min(1, { error: "Name is required" }),
  description: z.string().trim().optional(),
  posterKey: z.string().optional(),
  charge: z.coerce.number().positive({ error: "Negative numbers not allowed" }),
  serviceId: z.uuid().min(1, { error: "Service id is required" }),
});
