import { connectDatabase } from "@/config/database";
import { CareerApplication } from "./model";
import type { ApplicationInput } from "./schema";

export const careersRepository = {
  async create(input: Omit<ApplicationInput, "website">) {
    await connectDatabase();
    return CareerApplication.create(input);
  },
  async list() {
    await connectDatabase();
    return CareerApplication.find().sort({ createdAt: -1 }).limit(100).lean();
  },
  async updateStatus(id: string, status: "new" | "reviewed") {
    await connectDatabase();
    return CareerApplication.findByIdAndUpdate(id, { $set: { status } }, { returnDocument: "after" }).lean();
  },
};
