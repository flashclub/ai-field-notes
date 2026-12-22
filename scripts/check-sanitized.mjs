#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB soft limit

const FORBIDDEN_PATTERNS = [
  { name: "local home path", re: /\/Users\/[A-Za-z0-9._-]+/g },
  { name: "internal CLI name", re: /\baiapikey\b/gi },
  { name: "internal image model", re: /\b(gpt-image|gptfree)\b/gi },
  { name: "loopback address", re: /\b127\.0\.0\.1:\d+/g },
  { name: "LAN IP", re: /\b192\.168\.\d+\.\d+:\d+/g },
  { name: "secret key pattern", re: /\b(sk-[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|CLOUDFLARE_API_TOKEN|R2_SECRET_ACCESS_KEY)\b/g },
  { name: "internal raw cache ref", re: /raw\/cache|ego-verified-sources\.json|章节视觉呼吸|无字概念图|无字底图/gi },
];

const TEXT_EXTS = new Set([".md", ".txt", ".json", ".csv", ".mjs", ".js", ".ts", ".yml", ".yaml"]);

async function walk(dir, out = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = await walk(ROOT);
const errors = [];
let totalBytes = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const stat = await fs.stat(file);
  totalBytes += stat.size;
  if (stat.size > MAX_FILE_BYTES) {
    errors.push(`OVERSIZE (${(stat.size / 1e6).toFixed(2)} MB): ${rel}`);
  }
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXTS.has(ext) || rel === "scripts/check-sanitized.mjs") continue;
  const text = await fs.readFile(file, "utf8");
  for (const rule of FORBIDDEN_PATTERNS) {
    const matches = text.match(rule.re);
    if (matches) {
      errors.push(`LEAK [${rule.name}] in ${rel}: ${[...new Set(matches)].slice(0, 3).join(", ")}`);
    }
  }
}

console.log(`Scanned ${files.length} files (${(totalBytes / 1024 / 1024).toFixed(2)} MB).`);
if (errors.length > 0) {
  console.error("SANITIZE CHECK FAILED:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log("SANITIZE CHECK PASSED: 0 leaks, 0 oversized files.");
