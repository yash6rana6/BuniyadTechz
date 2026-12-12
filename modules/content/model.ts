import { Schema, model } from "mongoose";

export const collections = [
  "site",
  "services",
  "projects",
  "articles",
  "pages",
] as const;
export type CollectionName = (typeof collections)[number];

export interface ContentDocument {
  contentType: CollectionName;
  slug: string;
  payload: Record<string, unknown>;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contentSchema = new Schema<ContentDocument>(
  {
    contentType: { type: String, required: true, enum: collections },
    slug: { type: String, required: true, trim: true, lowercase: true },
    payload: { type: Schema.Types.Mixed, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true, versionKey: false },
);

contentSchema.index({ contentType: 1, slug: 1 }, { unique: true });

export const ContentModel = model<ContentDocument>("Content", contentSchema);
