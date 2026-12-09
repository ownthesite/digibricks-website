import { z } from "zod";

export const PROJECT_TYPES = [
  "Feature Film VFX",
  "Commercial / Brand Film",
  "CGI & 3D Animation",
  "AR / VR / Immersive Media",
  "Pre-Production / Storyboarding",
  "DigiBricks VFX Academy Enquiry",
  "Other Production Requirement",
] as const;

export const TIMELINES = [
  "Immediate (Within 2 weeks)",
  "1–2 Months",
  "3–6 Months",
  "Pre-Production / Script Stage",
  "Flexible / Exploratory",
] as const;

export const projectEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  company: z
    .string()
    .trim()
    .max(120, "Company or production house must be under 120 characters.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(150),
  phone: z
    .string()
    .trim()
    .min(7, "Please provide a valid contact phone number.")
    .max(25, "Phone number is too long.")
    .regex(/^[+\d\s()-]{7,25}$/, "Please enter digits and standard phone symbols only."),
  projectType: z.enum(PROJECT_TYPES, {
    message: "Please select a project or enquiry type.",
  }),
  timeline: z.enum(TIMELINES, {
    message: "Please select an estimated timeline.",
  }),
  requirements: z
    .string()
    .trim()
    .min(15, "Please share brief project details (at least 15 characters).")
    .max(3000, "Message must be under 3,000 characters."),
  referenceUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL starting with https:// or http://.")
    .optional()
    .or(z.literal("")),
  /** Honeypot spam trap — must remain empty */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ProjectEnquiryInput = z.infer<typeof projectEnquirySchema>;
