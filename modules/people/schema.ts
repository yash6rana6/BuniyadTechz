import { z } from "zod";

const date = z.iso.date();
export const personInput = z.object({
  salutation: z.enum(["", "Mr.", "Ms.", "Mrs.", "Dr."]).default(""),
  fullName: z.string().trim().min(2).max(120),
  kind: z.enum(["intern", "employee"]),
  roleTitle: z.string().trim().min(2).max(120),
  department: z.string().trim().max(100).default(""),
  offerDate: date,
  joiningDate: date,
  endDate: date.nullable().optional(),
  workplace: z.string().trim().max(160).default("Moradabad, Uttar Pradesh, India"),
  compensation: z.string().trim().max(180).default(""),
  responsibilities: z.string().trim().max(1200).default(""),
  publicNote: z.string().trim().max(300).default(""),
  status: z.enum(["offered", "active", "ended", "revoked"]).default("offered"),
}).refine((value) => !value.endDate || value.endDate >= value.joiningDate, { path: ["endDate"], message: "End date must be on or after joining date" });

export type PersonInput = z.infer<typeof personInput>;
