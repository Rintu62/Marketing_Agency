import { z } from "zod";

export const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name (at least 2 characters).")
    .max(60, "First name is too long."),
  lastName: z
    .string()
    .trim()
    .min(2, "Please enter your last name (at least 2 characters).")
    .max(60, "Last name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number is too long.")
    .regex(/^[+()\d\s-]+$/, "Phone number may only contain digits, spaces, +, -, and parentheses."),
  serviceType: z
    .string()
    .trim()
    .min(2, "Please choose a service type."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters).")
    .max(2000, "Message must be under 2,000 characters."),
  turnstileToken: z.string().optional(),
  websiteUrl: z.string().optional(),
  formLoadedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
