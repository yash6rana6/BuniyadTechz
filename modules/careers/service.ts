import mongoose from "mongoose";
import { z } from "zod";
import { AppError } from "@/errors/AppError";
import { requireAdmin } from "@/modules/admin/auth";
import { careersRepository } from "./repository";
import { applicationInput } from "./schema";

export const careersService = {
  async apply(raw: unknown) {
    const input = applicationInput.parse(raw);
    if (input.website) return { accepted: true };
    await careersRepository.create({ name: input.name, email: input.email, track: input.track, portfolio: input.portfolio, message: input.message });
    return { accepted: true };
  },
  async list() {
    await requireAdmin();
    const records = await careersRepository.list();
    return records.map(record => ({ id: String(record._id), name: record.name, email: record.email, track: record.track, portfolio: record.portfolio, message: record.message, status: record.status, createdAt: record.createdAt }));
  },
  async updateStatus(id: string, raw: unknown) {
    await requireAdmin();
    if (!mongoose.isValidObjectId(id)) throw AppError.badRequest("Invalid application ID");
    const { status } = z.object({ status: z.enum(["new", "reviewed"]) }).parse(raw);
    const record = await careersRepository.updateStatus(id, status);
    if (!record) throw AppError.notFound("Application not found");
    return { id: String(record._id), status: record.status };
  },
};
