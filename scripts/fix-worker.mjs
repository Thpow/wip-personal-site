/**
 * Post-build patch for Cloudflare Pages output (`dist/_worker.js`).
 *
 * Rewrites bare `"entry.cloudflare-pages"` / `'entry.cloudflare-pages'` import
 * specifiers to relative `"./entry.cloudflare-pages"` specifiers so Cloudflare
 * Workers can resolve the sibling bundle at runtime. Idempotent and fails
 * loudly if the worker file or expected specifier is missing.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORKER = join(process.cwd(), "dist", "_worker.js");
const TARGET = '"./entry.cloudflare-pages"';

if (!existsSync(WORKER)) {
  console.error(`fix-worker: missing ${WORKER}; run qwik build first.`);
  process.exit(1);
}

const original = readFileSync(WORKER, "utf8");
const updated = original
  .replaceAll('"entry.cloudflare-pages"', TARGET)
  .replaceAll("'entry.cloudflare-pages'", TARGET);

if (!updated.includes(TARGET)) {
  console.error(
    `fix-worker: ${WORKER} does not contain an entry.cloudflare-pages specifier to rewrite.`,
  );
  process.exit(1);
}

if (updated !== original) {
  writeFileSync(WORKER, updated, "utf8");
}
