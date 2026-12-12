import mongoose from "mongoose";
import { z } from "zod";
import { AppError } from "@/errors/AppError";
import { requireAdmin } from "./auth";
import { hashPassword } from "./password";
import { adminRepository } from "./repository";

const newAdmin = z.object({ email: z.email().transform(value => value.trim().toLowerCase()), temporaryPassword: z.string().min(12).max(200) });

async function requireSuperadmin() {
  const email = await requireAdmin();
  const account = await adminRepository.byEmail(email);
  if (!account || !["owner", "superadmin"].includes(account.role)) throw AppError.forbidden("Superadmin access required");
  return account;
}

function publicAccount(record: Record<string, unknown>) {
  return { id: String(record._id), email: record.email, role: record.role, slot: record.slot, createdAt: record.createdAt };
}

export const adminUsersService = {
  async list() {
    await requireSuperadmin();
    return (await adminRepository.listUsers()).map(publicAccount);
  },
  async create(input: unknown) {
    await requireSuperadmin();
    const data = newAdmin.parse(input);
    if (await adminRepository.byEmail(data.email)) throw new AppError(409, "ADMIN_EXISTS", "This email already has an admin account");
    if (await adminRepository.bySlot(2)) throw new AppError(409, "ADMIN_LIMIT_REACHED", "Only two admin accounts are allowed");
    try {
      const created = await adminRepository.create(data.email, hashPassword(data.temporaryPassword), "superadmin", 2);
      return publicAccount(created);
    } catch (error) {
      if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) throw new AppError(409, "ADMIN_LIMIT_REACHED", "Only two admin accounts are allowed, or this email is already in use");
      throw error;
    }
  },
  async remove(id: string) {
    await requireSuperadmin();
    if (!mongoose.isValidObjectId(id)) throw AppError.badRequest("Invalid admin ID");
    const account = await adminRepository.byId(id);
    if (!account) throw AppError.notFound("Admin account not found");
    if (account.slot === 1 || account.role === "owner") throw AppError.forbidden("Primary superadmin cannot be deleted");
    const removed = await adminRepository.removeSecondary(id);
    if (!removed) throw AppError.notFound("Admin account not found");
    return { deleted: true };
  },
};
