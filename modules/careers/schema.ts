import { z } from "zod";

export const applicationInput = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(254),
  track: z.enum(["internship", "experienced"]),
  portfolio: z.union([z.url().refine(value => /^https?:\/\//.test(value)), z.literal("")]).default(""),
  message: z.string().trim().min(20).max(2000),
  website: z.string().max(200).default(""),
}).strict();

export type ApplicationInput = z.infer<typeof applicationInput>;
