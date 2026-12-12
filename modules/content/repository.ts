import { ContentModel, type CollectionName } from "./model";
import { connectDatabase } from "../../config/database";

export class ContentRepository {
  async list(collection: CollectionName, page: number, limit: number) {
    await connectDatabase();
    const filter = { contentType: collection, published: true };
    const [items, total] = await Promise.all([
      ContentModel.find(filter)
        .sort({ slug: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      ContentModel.countDocuments(filter),
    ]);
    return {
      items: items.map((item) => ({ ...item.payload, slug: item.slug })),
      total,
    };
  }

  async findOne(collection: CollectionName, slug: string) {
    await connectDatabase();
    const item = await ContentModel.findOne({
      contentType: collection,
      slug,
      published: true,
    }).lean();
    return item ? { ...item.payload, slug: item.slug } : null;
  }
}
