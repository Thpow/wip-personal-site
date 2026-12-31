import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const failures = [];

function check(name, ok, remedy) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (!ok) failures.push(`${name}\n    ${remedy}`);
}

function filesize(path) {
  return existsSync(path) && statSync(path).isFile() ? statSync(path).size : 0;
}

const htmlPath = join(dist, "index.html");
check("dist/index.html exists", filesize(htmlPath) > 10000, "Run npm run build.");
const html = existsSync(htmlPath) ? readFileSync(htmlPath, "utf8") : "";

for (const asset of ["assets/ink.css", "assets/site.js", "assets/fonts/Anton-400.woff2", "assets/fonts/IBMPlexMono-400.woff2", "resume.pdf", "og.png", "llms.txt", "sitemap.xml", "robots.txt", "humans.txt"]) {
  check(`${asset} copied`, filesize(join(dist, asset)) > 0, `Missing ${asset}; check assets/ and public/.`);
}

check("no Qwik runtime in output", !html.includes("qwik") && !html.includes("q-"), "The output should be hand-authored static HTML plus assets/site.js.");
check("JSON-LD Person block present", html.includes('"@type":"Person"') && html.includes('"name":"Thomas Powell"'), "Keep the Person structured-data block in index.html.");
check("canonical present", html.includes('rel="canonical" href="https://thomaspowell.dev/"'), "The canonical URL must point at https://thomaspowell.dev/.");
check("island hooks present", (html.match(/data-isl=/g) || []).length >= 9, "The static markup should expose the vanilla island hooks.");

for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
  try {
    JSON.parse(match[1]);
  } catch (error) {
    failures.push(`invalid JSON-LD: ${error.message}`);
  }
}

if (failures.length) {
  console.error(`\n${failures.length} verification failure(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log("\nstatic verification passed");
