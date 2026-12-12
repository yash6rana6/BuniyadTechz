import { connectDatabase } from "@/config/database";
import { Person } from "./model";
import type { PersonInput } from "./schema";

export const peopleRepository = {
  async create(input: PersonInput & { reference: string; verificationTokenHash: string; verificationToken: string }) {
    await connectDatabase();
    return Person.create(input);
  },
  async list() {
    await connectDatabase();
    return Person.find().sort({ createdAt: -1 }).limit(200).lean();
  },
  async byId(id: string, token = false) {
    await connectDatabase();
    return Person.findById(id).select(token ? "+verificationToken" : "").lean();
  },
  async referencesStartingWith(prefix: string) {
    await connectDatabase();
    const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const records = await Person.find({ reference: { $regex: `^${escaped}` } }).select("reference").lean<{ reference: string }[]>();
    return records.map((record) => record.reference);
  },
  async byTokenHash(hash: string) {
    await connectDatabase();
    return Person.findOne({ verificationTokenHash: hash }).lean();
  },
  async update(id: string, input: Partial<PersonInput>) {
    await connectDatabase();
    return Person.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true }).lean();
  },
};
