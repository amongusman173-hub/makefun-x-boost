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
    ? (parsed as { posts: unknown[] }).posts
    : [];

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, contents);

console.log(`Copied ${posts.length} post${posts.length === 1 ? "" : "s"} to ${targetPath}`);
