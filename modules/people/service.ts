import { createHash, randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { AppError } from "@/errors/AppError";
import { peopleRepository } from "./repository";
import { personInput } from "./schema";

function safeId(id: string) { if (!mongoose.isValidObjectId(id)) throw AppError.badRequest("Invalid record ID"); return id; }
// Offer references follow the letterhead format: BT/OFFR/<year>/<three-digit sequence>.
async function nextReference(year: string) {
  const prefix = `BT/OFFR/${year}/`;
  const used = await peopleRepository.referencesStartingWith(prefix);
  const highest = used.reduce((max, reference) => Math.max(max, Number(reference.slice(prefix.length)) || 0), 0);
  return `${prefix}${String(highest + 1).padStart(3, "0")}`;
}
function publicData(record: Record<string, unknown>) {
  return { reference: record.reference, fullName: record.fullName, kind: record.kind, roleTitle: record.roleTitle, department: record.department, offerDate: record.offerDate, joiningDate: record.joiningDate, endDate: record.endDate, workplace: record.workplace, publicNote: record.publicNote, status: record.status };
}
export const peopleService = {
  async create(raw: unknown) {
    const input = personInput.parse(raw);
    const token = randomBytes(32).toString("base64url");
    const reference = await nextReference(input.offerDate.slice(0, 4));
    const record = await peopleRepository.create({ ...input, endDate: input.endDate || undefined, reference, verificationTokenHash: createHash("sha256").update(token).digest("hex"), verificationToken: token });
    return { id: record.id, reference: record.reference };
  },
  async list() {
    const records = await peopleRepository.list();
    return records.map((record) => ({ ...publicData(record), id: String(record._id), createdAt: record.createdAt }));
  },
  async get(id: string) {
    const record = await peopleRepository.byId(safeId(id), true);
    if (!record) throw AppError.notFound("Record not found");
    return { ...publicData(record), id: String(record._id), salutation: record.salutation, compensation: record.compensation, responsibilities: record.responsibilities, verificationToken: record.verificationToken };
  },
  async update(id: string, raw: unknown) {
    const input = personInput.partial().parse(raw);
    const record = await peopleRepository.update(safeId(id), input);
    if (!record) throw AppError.notFound("Record not found");
    return { ...publicData(record), id: String(record._id) };
  },
  async verify(token: string) {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) throw AppError.notFound("Verification record not found");
    const record = await peopleRepository.byTokenHash(createHash("sha256").update(token).digest("hex"));
    if (!record) throw AppError.notFound("Verification record not found");
    return publicData(record);
  },
};
