import { Schema, model } from "mongoose";

export interface EnquiryDocument {
  name: string;
  email: string;
  service: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const enquirySchema = new Schema<EnquiryDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    service: { type: String, default: "", maxlength: 120 },
    message: { type: String, required: true, maxlength: 5_000 },
  },
  { timestamps: true, versionKey: false },
);

enquirySchema.index({ createdAt: -1 });

export const EnquiryModel = model<EnquiryDocument>("Enquiry", enquirySchema);
