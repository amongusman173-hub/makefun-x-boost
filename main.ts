// Copies the post list from POSTS.json to /output/POSTS.json unchanged, after
// checking that it holds 1 to 4 post URLs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.POSTS_OUTPUT_DIR || "/output";
const sourcePath = join(repoRoot, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

const contents = readFileSync(sourcePath);
const parsed: unknown = JSON.parse(contents.toString("utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && Array.isArray((parsed as { posts?: unknown }).posts)
    ? (parsed as { posts: unknown }).posts
    : null;

if (posts === null || posts.length < 1 || posts.length > 4 || !posts.every((post) => typeof post === "string")) {
  console.error("POSTS.json must contain a \"posts\" array of 1 to 4 strings; nothing was written.");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, contents);

console.log(`Copied ${posts.length} post${posts.length === 1 ? "" : "s"} to ${targetPath}`);
