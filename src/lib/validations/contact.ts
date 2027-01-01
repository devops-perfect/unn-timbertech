import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  companyName: z
    .string()
    .trim()
    .max(120, "Company name cannot exceed 120 characters.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(
      /^[+]?[\d\s\-()]{7,20}$/,
      "Phone number can only include digits, spaces, +, -, and parentheses."
    ),
  subject: z
    .string()
    .trim()
    .min(3, "Please provide a brief subject for your enquiry.")
    .max(140, "Subject cannot exceed 140 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your requirement (at least 10 characters).")
    .max(2000, "Message cannot exceed 2,000 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
