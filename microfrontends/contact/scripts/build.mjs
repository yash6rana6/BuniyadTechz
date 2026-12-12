import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "../../public/microfrontends");
await mkdir(output, { recursive: true });
await copyFile(resolve(root, "src/contact.js"), resolve(output, "contact.js"));
