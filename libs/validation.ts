//- lib/validation.ts

import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string()
    .min(1, { message: "Email tidak boleh kosong." })
    .email({ message: "Format email tidak valid." }),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: "Anda harus menerima syarat dan ketentuan."
  }),
});

export type WaitlistFormValues = z.infer<typeof waitlistSchema>;
