import mongoose, { Schema } from "mongoose";

const schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  track: { type: String, enum: ["internship", "experienced"], required: true },
  portfolio: String,
  message: { type: String, required: true },
  status: { type: String, enum: ["new", "reviewed"], default: "new" },
}, { timestamps: true });

export const CareerApplication = mongoose.models.CareerApplication || mongoose.model("CareerApplication", schema);
