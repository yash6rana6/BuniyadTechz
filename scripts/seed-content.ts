import nextEnv from "@next/env";
import { connect, disconnect } from "mongoose";
import { getEnv } from "../config/env";
import { ContentModel, type CollectionName } from "../modules/content/model";
import { site } from "../data/site";
import { pages } from "../data/pages";
import { projects, articles } from "../data/editorial";
import {
  articleDetails,
  pageExtras,
  projectDetails,
  serviceDetails,
} from "../data/details";

nextEnv.loadEnvConfig(process.cwd());
const env = getEnv();
const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
type SeedEntry = {
  collection: CollectionName;
  slug: string;
  payload: Record<string, unknown>;
};

const entries: SeedEntry[] = [
  { collection: "site", slug: "main", payload: { ...site } },
  ...site.services.map((item) => ({
    collection: "services" as const,
    slug: slugify(item.title),
    payload: { ...item, detail: serviceDetails[slugify(item.title)] },
  })),
  ...projects.map((item) => ({
    collection: "projects" as const,
    slug: item.slug,
    payload: { ...item, detail: projectDetails[item.slug] },
  })),
  ...articles.map((item) => ({
    collection: "articles" as const,
    slug: item.slug,
    payload: { ...item, detail: articleDetails[item.slug] },
  })),
  ...Object.entries(pages).map(([slug, item]) => ({
    collection: "pages" as const,
    slug,
    payload: { ...item, extra: pageExtras[slug] },
  })),
];

async function seed() {
  await connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });
  for (const entry of entries) {
    await ContentModel.updateOne(
      { contentType: entry.collection, slug: entry.slug },
      { $set: { payload: entry.payload, published: true } },
      { upsert: true },
    );
  }
  console.info(`Seeded ${entries.length} published content entries.`);
  await disconnect();
}

seed().catch(async (error: unknown) => {
  console.error(
    `Content seed failed: ${error instanceof Error ? error.name : "UnknownError"}`,
  );
  await disconnect();
  process.exit(1);
});
