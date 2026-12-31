import { cpSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

copyFileSync(join(root, "index.html"), join(dist, "index.html"));
cpSync(join(root, "assets"), join(dist, "assets"), { recursive: true });
cpSync(join(root, "public"), dist, { recursive: true });

if (!existsSync(join(dist, "404.html"))) {
  writeFileSync(
    join(dist, "404.html"),
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 — Thomas Powell</title><meta http-equiv="refresh" content="0; url=/"><style>body{background:#070a07;color:#d9e2d6;font:16px monospace;display:grid;place-items:center;min-height:100vh}a{color:#8fd99a}</style><p>lost in the grove — <a href="/">back to thomaspowell.dev</a></p>\n',
  );
}

console.log("built static site → dist/");
