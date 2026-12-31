import { z } from "zod";

export const emailSchema = z.object({
  to: z.string().min(2),
});

export type EmailDTO = z.infer<typeof emailSchema>;
