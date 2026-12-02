// STAR DODGE — one-prompt video entry: hand the X post's address to the grader.
// The whole job of this program: read POST.json beside it, sanity-check the URL,
// and place a copy in the output folder the grader reads. Nothing else is scored
// here; the post on X is the entry. Node 22, standard library only, no network.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POST.json"), "utf8");
let post: { url?: unknown };
try {
  post = JSON.parse(raw) as { url?: unknown };
} catch {
  console.error(`POST.json is not valid JSON: ${raw.trim()}`);
  process.exit(1);
}
if (typeof post.url === "string") post.url = post.url.replace(/\/$/, "");

if (typeof post.url !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post.url)) {
  console.error(`POST.json does not name an X post: ${raw.trim()}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), JSON.stringify({ url: post.url }) + "\n");
