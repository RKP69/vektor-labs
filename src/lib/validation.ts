import { z } from "zod";

export const SERVICE_OPTIONS = [
  "AI Systems & Automation",
  "Cloud & Platform Engineering",
  "Spatial 3D & Interactive Web",
  "Enterprise Data Architecture",
  "Advisory & Technical Audit",
] as const;

export const BUDGET_OPTIONS = [
  "Under $25,000 (Sample Tier)",
  "$25,000 – $75,000",
  "$75,000 – $150,000",
  "$150,000+",
  "To be discussed",
] as const;

export const CONSULTATION_TYPES = [
  "30-Min Discovery Call",
  "Architecture Review",
  "Executive Briefing",
] as const;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(2, "Please select a service area.").max(100),
  budget: z.string().trim().min(2, "Please select an estimated range.").max(80),
  consultationType: z.string().trim().min(2).max(80).default("30-Min Discovery Call"),
  preferredDate: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters about your project or goals.")
    .max(2500, "Message must be 2,500 characters or fewer."),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Please confirm we may use these details to respond to your enquiry.",
    }),
  // Honeypot field — must stay empty for real users
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
