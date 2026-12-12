import { connectDatabase } from "@/config/database";
import { AdminAttempt, AdminUser } from "./model";

export const adminRepository = {
  async byEmail(email: string, withPassword = false) {
    await connectDatabase();
    return AdminUser.findOne({ email: email.toLowerCase() }).select(withPassword ? "+passwordHash" : "").lean();
  },
  async create(email: string, passwordHash: string, role: "owner" | "superadmin", slot: 1 | 2) {
    await connectDatabase();
    await AdminUser.init();
    return AdminUser.create({ email: email.toLowerCase(), passwordHash, role, slot });
  },
  async listUsers() {
    await connectDatabase();
    return AdminUser.find().sort({ slot: 1 }).select("email role slot createdAt").lean();
  },
  async bySlot(slot: 1 | 2) {
    await connectDatabase();
    return AdminUser.findOne({ slot }).lean();
  },
  async byId(id: string) {
    await connectDatabase();
    return AdminUser.findById(id).lean();
  },
  async removeSecondary(id: string) {
    await connectDatabase();
    return AdminUser.findOneAndDelete({ _id: id, slot: 2, role: "superadmin" }).lean();
  },
  async migrateOwner(email: string) {
    await connectDatabase();
    return AdminUser.findOneAndUpdate({ email: email.toLowerCase(), $or: [{ slot: { $exists: false } }, { role: { $exists: false } }] }, { $set: { role: "owner", slot: 1 } }, { returnDocument: "after" }).lean();
  },
  async replacePassword(email: string, oldHash: string, passwordHash: string) {
    await connectDatabase();
    return AdminUser.findOneAndUpdate(
      { email: email.toLowerCase(), passwordHash: oldHash },
      { $set: { passwordHash }, $inc: { sessionVersion: 1 } },
      { returnDocument: "after" },
    ).lean();
  },
  async attempts(key: string) {
    await connectDatabase();
    const now = new Date();
    const record = await AdminAttempt.findOne({ key }).lean();
    if (record && record.resetAt > now) return record.attempts as number;
    if (record) await AdminAttempt.deleteOne({ key });
    return 0;
  },
  async fail(key: string) {
    await connectDatabase();
    const resetAt = new Date(Date.now() + 15 * 60_000);
    await AdminAttempt.findOneAndUpdate({ key }, { $inc: { attempts: 1 }, $setOnInsert: { resetAt, expiresAt: resetAt } }, { upsert: true });
  },
  async clear(key: string) {
    await connectDatabase();
    await AdminAttempt.deleteOne({ key });
  },
};
