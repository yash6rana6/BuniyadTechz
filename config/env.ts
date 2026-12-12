import { z } from "zod";

const schema = z.object({
  MONGODB_URI: z
    .string()
    .trim()
    .refine(
      (value) =>
        value.startsWith("mongodb://") || value.startsWith("mongodb+srv://"),
      "Must be a MongoDB URI",
    ),
});

export function getEnv() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(
      `Invalid server environment: ${parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")}`,
    );
  }
  return parsed.data;
}

const adminSchema = z.object({
  ADMIN_SESSION_SECRET: z.string().min(32),
});

export function getAdminEnv() {
  const parsed = adminSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(`Invalid admin environment: ${parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")}`);
  }
  return parsed.data;
}
