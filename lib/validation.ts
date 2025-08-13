// src/lib/validation.ts
import { z } from "zod";

export const authSchema = z.object({
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});

export type AuthFormData = z.infer<typeof authSchema>;
