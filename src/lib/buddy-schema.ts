import { z } from "zod";

/** Mentoring is for adults only, so there is no under-18 value and the age is required. */
export const ADULT_AGE_RANGES = ["18_25", "26_35", "36_50", "50_plus"] as const;

export const buddyRequestSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  lang: z.string().trim().max(10).default("ar"),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  gender: z.enum(["male", "female", "prefer_not"]).optional(),
  age_range: z.enum(ADULT_AGE_RANGES),
  timezone: z.string().trim().max(80).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
  website: z.string().optional(), // honeypot
  turnstileToken: z.string().optional(),
});
