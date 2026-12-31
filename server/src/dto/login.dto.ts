import { z } from "zod";

export const loginSchema = z.object({
  name: z.string().min(2).max(30).trim(),
  email: z
    .email()
    .min(5)
    .trim()
    .transform((email) => email.toLowerCase()),
  password: z.string().min(8).max(30),
});

export type LoginDTO = z.infer<typeof loginSchema>;
