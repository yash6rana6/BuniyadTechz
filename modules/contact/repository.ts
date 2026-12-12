import { EnquiryModel } from "./model";
import type { CreateEnquiryInput } from "./schema";
import { connectDatabase } from "../../config/database";

export class ContactRepository {
  async create(input: Omit<CreateEnquiryInput, "website">) {
    await connectDatabase();
    const entry = await EnquiryModel.create(input);
    return { id: entry.id as string, createdAt: entry.createdAt.toISOString() };
  }
}
