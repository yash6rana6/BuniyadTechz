import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const incoming = path.join(root, "design", "incoming");
const output = path.join(root, "public", "images", "scenes");
const registry = path.join(root, "data", "imported-scenes.json");
const source = await fs.readFile(path.join(root, "data", "scene-slots.ts"), "utf8");
const keys = [...source.matchAll(/^\s*"([a-z][a-z-]+)":\s*\{ fallback:/gm)].map(match => match[1]);

await fs.mkdir(incoming, { recursive: true });
await fs.mkdir(output, { recursive: true });

const complete = {};
const incomplete = [];
for (const key of keys) {
  const day = path.join(incoming, `${key}-day.png`);
  const night = path.join(incoming, `${key}-night.png`);
  const dayExists = await fs.access(day).then(() => true, () => false);
  const nightExists = await fs.access(night).then(() => true, () => false);
  if (dayExists !== nightExists) {
    incomplete.push(`${key}: ${dayExists ? "night" : "day"} image missing`);
    continue;
  }
  if (!dayExists) continue;
  for (const variant of ["day", "night"]) {
    const from = variant === "day" ? day : night;
    await sharp(from).resize({ width: 2560, withoutEnlargement: true }).webp({ quality: 88, effort: 6 }).toFile(path.join(output, `${key}-${variant}.webp`));
  }
  complete[key] = { day: `/images/scenes/${key}-day.webp`, night: `/images/scenes/${key}-night.webp` };
}
await fs.writeFile(registry, `${JSON.stringify(complete, null, 2)}\n`);
console.log(`Imported ${Object.keys(complete).length} complete scene pairs. ${keys.length - Object.keys(complete).length} using existing artwork.`);
for (const issue of incomplete) console.warn(issue);
if (incomplete.length) process.exitCode = 1;
