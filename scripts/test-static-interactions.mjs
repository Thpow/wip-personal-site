import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

function defaultBrowser() {
  if (process.platform === "win32") return "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
  const chromeRoot = "/opt/.devin/chrome/chrome";
  if (existsSync(chromeRoot)) {
    const version = readdirSync(chromeRoot).filter((name) => name.startsWith("linux-")).sort().at(-1);
    if (version) return join(chromeRoot, version, "chrome-linux64/chrome");
  }
  return "google-chrome";
}
const BROWSER = process.env.CDP_BROWSER || defaultBrowser();
const PORT = 9223;
const URL_UNDER_TEST = process.argv[2] || "http://127.0.0.1:4173/";
const profile = mkdtempSync(join(tmpdir(), "tp-static-cdp-"));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const edge = spawn(BROWSER, [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });
edge.stderr?.resume();
let browserExit = null;
edge.on("error", (error) => {
  browserExit = `spawn error: ${error.message}`;
});
edge.on("exit", (code, signal) => {
  browserExit = `browser exited early with code ${code} signal ${signal}`;
});

async function waitForDevtools() {
  for (let i = 0; i < 80; i++) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (response.ok) return;
    } catch {}
    await sleep(150);
  }
  throw new Error(`browser DevTools endpoint did not start${browserExit ? ` (${browserExit})` : ""}`);
}

class Cdp {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (!message.id) return;
      const pending = this.pending.get(message.id);
      if (!pending) return;
      this.pending.delete(message.id);
      if (message.error) pending.reject(new Error(message.error.message));
      else pending.resolve(message.result);
    });
  }
  open() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
  close() {
    this.ws.close();
  }
}

let cdp;
const failures = [];
function assert(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures.push(name);
}

async function evaluate(expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || "page evaluation failed");
  return result.result?.value;
}

async function waitFor(expression, timeout = 5000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await evaluate(expression)) return true;
    await sleep(100);
  }
  return false;
}

try {
  await waitForDevtools();
  const targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page = targets.find((target) => target.type === "page");
  cdp = new Cdp(page.webSocketDebuggerUrl);
  await cdp.open();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  await cdp.send("Page.navigate", { url: URL_UNDER_TEST });
  await sleep(1200);

  assert("document loads as static HTML", await evaluate("document.readyState === 'complete' && !!document.querySelector('[data-isl]')"));
  assert("hero agent panel starts hidden", await evaluate("document.querySelector('[data-isl=\"hero-tabs\"] [data-panel=\"agent\"]').hidden"));
  await evaluate("document.querySelector('[data-isl=\"hero-tabs\"] [data-tab=\"agent\"]').click()");
  assert("hero agent tab switches panels", await evaluate("!document.querySelector('[data-isl=\"hero-tabs\"] [data-panel=\"agent\"]').hidden && document.querySelector('[data-isl=\"hero-tabs\"] [data-panel=\"human\"]').hidden"));

  await evaluate("document.querySelector('[data-isl=\"metric-tabs\"] [data-tab=\"fleets\"]').click()");
  assert("metric tabs switch to fleet metrics", await evaluate("!document.querySelector('[data-isl=\"metric-tabs\"] [data-panel=\"fleets\"]').hidden && document.querySelector('[data-isl=\"metric-tabs\"] [data-panel=\"work\"]').hidden"));

  await evaluate("document.querySelector('#work').scrollIntoView({behavior:'instant'})");
  await sleep(500);
  await evaluate("document.querySelectorAll('[data-isl=\"work\"] [data-acc]')[1].click()");
  assert("work accordion opens internship role", await evaluate("document.querySelectorAll('[data-isl=\"work\"] .exp-body')[1] && !document.querySelectorAll('[data-isl=\"work\"] .exp-body')[1].hidden"));

  await evaluate("document.querySelector('#gate').scrollIntoView({behavior:'instant'})");
  assert("gate island hydrates near viewport", await waitFor("!!document.querySelector('[data-isl=\"gate\"]').dataset.islReady"));
  await evaluate("document.querySelector('[data-mode=\"open\"]').click()");
  for (let i = 0; i < 10; i++) await evaluate("document.querySelector('[data-isl=\"gate\"] [data-step]').click()");
  assert("ungated model checker finds counterexample", await evaluate("document.querySelector('[data-isl=\"gate\"] [data-verdict]').textContent.includes('counterexample found')"));
  await evaluate("document.querySelector('[data-mode=\"gated\"]').click()");
  for (let i = 0; i < 4; i++) await evaluate("document.querySelector('[data-isl=\"gate\"] [data-step]').click()");
  assert("gated mode holds unsigned orders at human gate", await evaluate("[...document.querySelectorAll('[data-isl=\"gate\"] .order')].some((el) => el.textContent.includes('⏸'))"));
  await evaluate("[...document.querySelectorAll('[data-isl=\"gate\"] .order')].find((el) => el.textContent.includes('⏸'))?.click()");
  assert("clicking a held order signs it", await evaluate("[...document.querySelectorAll('[data-isl=\"gate\"] .order')].some((el) => el.textContent.includes('✓'))"));

  await evaluate("document.querySelector('#evals').scrollIntoView({behavior:'instant'})");
  assert("evals island hydrates near viewport", await waitFor("!!document.querySelector('[data-isl=\"evals\"]').dataset.islReady"));
  assert("evals reset to progressive-enhancement start state", await evaluate("document.querySelectorAll('[data-isl=\"evals\"] .case').length === 0"));
  await evaluate("document.querySelector('[data-isl=\"evals\"] [data-run]').click()");
  assert("eval run completes", await waitFor("document.querySelectorAll('[data-isl=\"evals\"] .case').length === 8", 7000));
  assert("eval failure verdict appears", await evaluate("document.querySelector('[data-isl=\"evals\"] [data-verdict]').textContent.includes('assertion_failed')"));
  await evaluate("document.querySelector('[data-isl=\"evals\"] [data-shrink]').click()");
  assert("eval shrink produces minimal repro", await evaluate("document.querySelector('[data-isl=\"evals\"] [data-verdict]').textContent.includes('minimal repro')"));

  await evaluate("document.querySelector('#fleet').scrollIntoView({behavior:'instant'})");
  assert("fleet island hydrates near viewport", await waitFor("!!document.querySelector('[data-isl=\"fleet\"]').dataset.islReady"));
  await evaluate("document.querySelector('[data-bird=\"7\"]').click()");
  assert("fleet detail switches to ROOK", await evaluate("document.querySelector('[data-d-out]').textContent.includes('38 prs merged')"));

  await evaluate("document.querySelector('#cycle').scrollIntoView({behavior:'instant'})");
  assert("cycle island hydrates near viewport", await waitFor("!!document.querySelector('[data-isl=\"cycle\"]').dataset.islReady"));
  await evaluate("document.querySelector('[data-turn=\"12\"]').click()");
  assert("cycle detail switches to Ideas turn", await evaluate("document.querySelector('[data-d-title]').textContent.includes('Ideas')"));

  await evaluate("document.querySelector('#stack').scrollIntoView({behavior:'instant'})");
  assert("stack island hydrates near viewport", await waitFor("!!document.querySelector('[data-isl=\"stack\"]').dataset.islReady"));
  await evaluate("document.querySelectorAll('[data-isl=\"stack\"] [data-svc]')[1].click()");
  assert("stack service accordion opens languages", await evaluate("!document.querySelectorAll('[data-isl=\"stack\"] .svc-body')[1].hidden"));

  assert("scroll spy marks current section", await waitFor("document.querySelector('.rd-rail nav a[data-sec=\"stack\"]').classList.contains('active')", 2500));
} catch (error) {
  console.error(`ERROR  ${error.message}`);
  failures.push(error.message);
} finally {
  try { cdp?.close(); } catch {}
  try { edge.kill(); } catch {}
  await sleep(400);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 4, retryDelay: 250 }); } catch {}
}

if (failures.length) {
  console.error(`\n${failures.length} interaction check(s) failed`);
  process.exit(1);
}
console.log("\nall static island interactions passed");
