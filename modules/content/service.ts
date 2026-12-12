import { z } from "zod";
import { AppError } from "../../errors/AppError";
import { collections } from "./model";
import { ContentRepository } from "./repository";

const collectionSchema = z.enum(collections);
const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(120);
const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(1_000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export class ContentService {
  constructor(private readonly repository = new ContentRepository()) {}

  async list(collectionInput: unknown, query: unknown) {
    const collection = collectionSchema.parse(collectionInput);
    const { page, limit } = paginationSchema.parse(query);
    const result = await this.repository.list(collection, page, limit);
    return { ...result, page, limit, pages: Math.ceil(result.total / limit) };
  }

  async get(collectionInput: unknown, slugInput: unknown) {
    const collection = collectionSchema.parse(collectionInput);
    const slug = slugSchema.parse(slugInput);
    const item = await this.repository.findOne(collection, slug);
    if (!item) throw AppError.notFound(`${collection} entry not found`);
    return item;
  }
}

export const contentService = new ContentService();
