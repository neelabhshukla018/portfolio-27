import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  // Honeypot field for spam bots — accepted by schema so route can silently drop bots
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
