import mongoose, { Schema } from "mongoose";
const schema = new Schema({
  key: { type: String, required: true, unique: true },
  attempts: { type: Number, default: 0 },
  resetAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true },
});
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
export const AdminAttempt = mongoose.models.AdminAttempt || mongoose.model("AdminAttempt", schema);

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  sessionVersion: { type: Number, required: true, default: 0 },
  role: { type: String, enum: ["owner", "superadmin"], required: true },
  slot: { type: Number, enum: [1, 2], required: true, unique: true },
}, { timestamps: true });
export const AdminUser = mongoose.models.AdminUser || mongoose.model("AdminUser", userSchema);
