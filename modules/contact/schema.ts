import { z } from "zod";

export const createEnquirySchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: z.email().max(254),
    service: z.string().trim().max(120).optional().default(""),
    message: z.string().trim().min(10).max(5_000),
    website: z.string().trim().max(200).optional().default(""),
  })
  .strict();

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
