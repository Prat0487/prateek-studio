import { z } from "zod";

export const INQUIRY_INTENTS = [
  "Project Inquiry",
  "Cloud & DevOps Advisory",
  "AI / MLOps Architecture",
  "Collaboration",
] as const;

export const INQUIRY_BUDGETS = [
  "Under $10k",
  "$10k – $25k",
  "$25k – $60k",
  "$60k+",
  "Flexible / Exploring",
] as const;

export const INQUIRY_STATUSES = ["new", "reviewed", "replied"] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  company: z.string().trim().max(80, "Company name is too long.").optional().default(""),
  intent: z.enum(INQUIRY_INTENTS),
  budget: z.enum(INQUIRY_BUDGETS),
  timeline: z.string().trim().max(60).optional().default("Flexible"),
  message: z
    .string()
    .trim()
    .min(16, "Tell me a bit more (at least 16 characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(INQUIRY_STATUSES).optional(),
  internalNote: z.string().trim().max(600, "Note must be 600 characters or fewer.").optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(4, "Enter your password."),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export const reactionSchema = z.object({
  kind: z.enum(["project", "article"]),
  slug: z.string().trim().min(1).max(120),
  delta: z.union([z.literal(1), z.literal(-1)]),
});

export type ContactPayload = z.infer<typeof contactSchema>;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export interface StoredInquiry extends ContactPayload {
  id: string;
  createdAt: string;
  updatedAt?: string;
  status: InquiryStatus;
  internalNote?: string;
}

export interface PublicInquirySummary {
  id: string;
  name: string;
  company: string;
  intent: ContactPayload["intent"];
  budget: ContactPayload["budget"];
  timeline: string;
  messagePreview: string;
  createdAt: string;
  status: InquiryStatus;
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}
