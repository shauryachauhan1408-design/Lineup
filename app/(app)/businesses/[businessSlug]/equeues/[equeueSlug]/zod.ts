import { z } from "zod/v4";

export const joinQueueInput = z.object({
  name: z.string().trim().min(1, { error: "Name is required" }),
  equeueId: z.string(),
});
