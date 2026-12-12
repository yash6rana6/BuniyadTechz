import mongoose, { Schema } from "mongoose";

const schema = new Schema({
  salutation: String,
  fullName: { type: String, required: true },
  kind: { type: String, enum: ["intern", "employee"], required: true },
  roleTitle: { type: String, required: true },
  department: String,
  offerDate: { type: String, required: true },
  joiningDate: { type: String, required: true },
  endDate: String,
  workplace: String,
  compensation: String,
  responsibilities: String,
  publicNote: String,
  status: { type: String, enum: ["offered", "active", "ended", "revoked"], default: "offered" },
  reference: { type: String, unique: true, required: true },
  verificationTokenHash: { type: String, unique: true, required: true },
  verificationToken: { type: String, required: true, select: false },
}, { timestamps: true });

export const Person = mongoose.models.Person || mongoose.model("Person", schema);
