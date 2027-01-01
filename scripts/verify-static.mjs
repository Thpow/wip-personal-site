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

for (const asset of ["assets/ink.css", "assets/site.js", "assets/fonts/Anton-400.woff2", "assets/fonts/IBMPlexMono-400.woff2", "resume.pdf", "og.png", "llms.txt", "sitemap.xml", "robots.txt", "humans.txt", "projects/index.html", "writing/index.html", "writing/token-scoped-mcp-agent-harness/index.html", "writing/evaluating-llm-systems-in-ci/index.html"]) {
  check(`${asset} copied`, filesize(join(dist, asset)) > 0, `Missing ${asset}; check assets/ and public/.`);
}

check("no Qwik runtime in output", !html.includes("qwik") && !html.includes("q-"), "The output should be hand-authored static HTML plus assets/site.js.");
check("JSON-LD Person block present", html.includes('"@type":"Person"') && html.includes('"name":"Thomas Powell"'), "Keep the Person structured-data block in index.html.");
check("canonical present", html.includes('rel="canonical" href="https://thomaspowell.dev/"'), "The canonical URL must point at https://thomaspowell.dev/.");
check("island hooks present", (html.match(/data-isl=/g) || []).length >= 8, "The static markup should expose the vanilla island hooks.");

check("projects appendix canonical", readFileSync(join(dist, "projects/index.html"), "utf8").includes('rel="canonical" href="https://thomaspowell.dev/projects/"'), "Keep the projects appendix canonical URL correct.");
check("sitemap includes projects appendix", readFileSync(join(dist, "sitemap.xml"), "utf8").includes("https://thomaspowell.dev/projects/"), "Add /projects/ to public/sitemap.xml.");
check("IndexNow key present", existsSync(join(dist, "39d010b48158983c7d0a16cd6b81c6c9.txt")), "Keep the IndexNow verification key in public/.");
check("legacy redirects present", readFileSync(join(dist, "_redirects"), "utf8").includes("/portfolio/ / 301") && readFileSync(join(dist, "_redirects"), "utf8").includes("/research/ /projects/ 301"), "Preserve legacy /portfolio/ and /research/ redirects in public/_redirects.");
check("Search Console verification meta present", html.includes('name="google-site-verification" content="gT03t-IbhxPjfQtopmrd-3EogTe8MFGLiOxizozS984"'), "Keep the Google Search Console verification meta tag in index.html.");

const projectsHtml = readFileSync(join(dist, "projects/index.html"), "utf8");
const writingIndexHtml = readFileSync(join(dist, "writing/index.html"), "utf8");
const writingHtml = readFileSync(join(dist, "writing/token-scoped-mcp-agent-harness/index.html"), "utf8");
const evalWritingHtml = readFileSync(join(dist, "writing/evaluating-llm-systems-in-ci/index.html"), "utf8");
for (const match of `${html}\n${projectsHtml}\n${writingIndexHtml}\n${writingHtml}\n${evalWritingHtml}`.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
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
