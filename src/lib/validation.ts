import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string({ required_error: "Please enter your full name." })
    .trim()
    .min(2, "Please enter at least 2 characters for your full name.")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string({ required_error: "Please enter your email address." })
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string({ required_error: "Please enter a subject." })
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string({ required_error: "Please enter your message." })
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  // Honeypot field for spam bots — accepted by schema so route can silently drop bots
  website: z.string().max(500).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
