import { z } from "zod";
export const student = z.object({
  name: z.string().trim().min(2).max(60),
  grade: z.coerce.number().int().min(1).max(12),
});
export const email = z.email().max(200).toLowerCase();
export const password = z
  .string()
  .min(12)
  .max(72)
  .refine((x) => new TextEncoder().encode(x).length <= 72);
export const product = z.object({
  name: z.string().trim().min(2).max(100),
  category: z.string().min(1).max(50),
  price: z.coerce.number().int().positive().max(100000000),
  image: z
    .string()
    .regex(/^(\/images\/[123]\.png|https:\/\/res\.cloudinary\.com\/[^ ]+)$/),
});
