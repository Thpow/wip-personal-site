/* thomaspowell.dev — vanilla islands, after blood-lang.org's data-bw runtime.
   No framework, no hydration payload: each data-isl root owns a tiny controller. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function setPressed(buttons, active) {
  buttons.forEach((button) => {
    const on = button === active;
    button.setAttribute("aria-pressed", String(on));
    button.classList.toggle("on", on);
  });
}

function initTabs(root) {
  const tabs = $$('[data-tab]', root);
  const panels = $$('[data-panel]', root);
  if (!tabs.length || !panels.length) return;

  const select = (id) => {
    tabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.tab === id)));
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== id;
    });
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => select(tab.dataset.tab)));
  select(tabs.find((tab) => tab.getAttribute("aria-pressed") === "true")?.dataset.tab || tabs[0].dataset.tab);
}

function initAccordion(root, itemSelector, buttonSelector, bodySelector) {
  const items = $$(itemSelector, root);
  const close = (item) => {
    const button = $(buttonSelector, item);
    const body = $(bodySelector, item);
    if (!button || !body) return;
    button.setAttribute("aria-expanded", "false");
    body.hidden = true;
    const mark = $(".mark", button) || $(".desc", button);
    if (mark) mark.textContent = mark.classList.contains("desc") ? "+" : "▸";
  };
  const open = (item) => {
    const button = $(buttonSelector, item);
    const body = $(bodySelector, item);
    if (!button || !body) return;
    button.setAttribute("aria-expanded", "true");
    body.hidden = false;
    const mark = $(".mark", button) || $(".desc", button);
    if (mark) mark.textContent = mark.classList.contains("desc") ? "−" : "▾";
  };

  items.forEach((item) => {
    const button = $(buttonSelector, item);
    if (!button) return;
    button.addEventListener("click", () => {
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      items.forEach(close);
      if (!wasOpen) open(item);
    });
  });
}

const HERO_COMMANDS = {
  human: "curl -LO https://thomaspowell.dev/resume.pdf",
  agent: "read https://thomaspowell.dev/llms.txt — then pitch him like a colleague would.",
};

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

function initCopyButtons() {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;

    let text = button.getAttribute("data-copy") || "";
    if (!text) {
      const island = button.closest('[data-isl="hero-tabs"]');
      const active = island?.querySelector('[data-tab][aria-pressed="true"]')?.dataset.tab || "human";
      text = HERO_COMMANDS[active] || HERO_COMMANDS.human;
    }

    const old = button.textContent;
    const ok = await copyText(text);
    button.textContent = ok ? "copied" : "copy failed";
    setTimeout(() => {
      button.textContent = old === "copied" ? "copy" : old;
    }, 1400);
  });
}

function initScrollSpy() {
  const links = $$(".rd-rail nav a[data-sec]");
  if (!links.length) return;
  const sections = links
    .map((link) => document.getElementById(link.dataset.sec))
    .filter(Boolean);

  const update = () => {
    let active = sections[0]?.id || "top";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.34) active = section.id;
    }
    links.forEach((link) => link.classList.toggle("active", link.dataset.sec === active));
  };

  update();
  addEventListener("scroll", update, { passive: true });
}

function initWork(root) {
  initAccordion(root, ".exp", "[data-acc]", ".exp-body");
}

function initStack(root) {
  initAccordion(root, ".svc", "[data-svc]", ".svc-body");
}

const GATE_STAGES = ["desk", "risk", "gate", "broker"];
const ORDER_COUNT = 4;

function initGate(root) {
  const modeButtons = $$("[data-mode]", root);
  const stepButton = $("[data-step]", root);
  const replayButton = $("[data-replay]", root);
  const status = $("[data-status]", root);
  const hint = $("[data-hint]", root);
  const verdict = $("[data-verdict]", root);
  const stages = $$(".stage", root);
  const queues = $$(".gate-queue", root);
  const gateStage = $("[data-gate-stage]", root);
  const flag = $("[data-gate-flag]", root);
  const note = $("[data-gate-note]", root);
  const sourceVerdict = $("[data-gate-verdict]", root);
  if (!stepButton || !replayButton || !status || !stages.length) return;

  let gated = true;
  let orders = [];
  let tick = 0;
  let spawned = 0;
  let violation = null;

  const done = () => spawned === ORDER_COUNT && orders.every((order) => order.live);

  function markSourceWarn(element, warn) {
    element?.closest(".row")?.classList.toggle("warn", warn);
  }

  function render() {
    setPressed(modeButtons, modeButtons.find((button) => (button.dataset.mode === "gated") === gated));
    stepButton.disabled = done();
    replayButton.disabled = tick === 0;
    status.textContent = `· t = ${tick} · ${gated ? "human gate armed" : "gate bypassed"}`;
    hint.hidden = !(gated && tick > 0 && !done());

    stages.forEach((stage, index) => {
      const isGate = GATE_STAGES[index] === "gate";
      stage.classList.toggle("gate", isGate && gated);
      stage.classList.toggle("broken", isGate && !gated);
      const name = $(".sname", stage);
      if (name && isGate) name.textContent = gated ? "human gate" : "gate: off";
    });

    queues.forEach((queue) => {
      queue.textContent = "";
    });

    for (const order of orders) {
      const queue = queues[order.stage];
      if (!queue) continue;
      const held = gated && GATE_STAGES[order.stage] === "gate" && !order.signed;
      const rogue = order.live && !order.signed;
      const el = document.createElement("button");
      el.type = "button";
      el.className = ["order", order.signed ? "signed" : "", rogue ? "rogue" : order.live ? "live" : ""].join(" ").trim();
      el.textContent = `order #${order.id}${order.signed ? " ✓" : rogue ? " ✗" : held ? " ⏸" : ""}`;
      el.title = held ? "click to sign & release" : "";
      el.style.cursor = held ? "pointer" : "default";
      el.style.border = "none";
      el.style.font = "inherit";
      el.style.textAlign = "left";
      el.addEventListener("click", () => {
        if (!held) return;
        orders = orders.map((candidate) => candidate.id === order.id ? { ...candidate, signed: true } : candidate);
        render();
      });
      queue.append(el);
    }

    if (tick > 0) {
      verdict.hidden = false;
      if (violation !== null) {
        verdict.innerHTML = `<span class="v bad">counterexample found:</span> order #${violation} reached the broker unsigned in ${tick} steps. desk → risk → gate(off) → broker. <span style="color:var(--ink-faint)">this is the failure the gate exists to make impossible.</span>`;
      } else if (done()) {
        verdict.innerHTML = `<span class="v ok">property holds:</span> all ${ORDER_COUNT} orders executed, every one carries a signature. <span style="color:var(--ink-faint)">~4,096 states explored, 0 unsigned executions.</span>`;
      } else {
        verdict.innerHTML = `<span style="color:var(--ink-faint)">exploring… unsigned executions: 0</span>`;
      }
    } else {
      verdict.hidden = true;
      verdict.textContent = "";
    }

    if (flag) flag.textContent = String(gated);
    if (note) {
      note.textContent = gated ? "interlock on" : "interlock off";
      markSourceWarn(note, !gated);
    }
    if (sourceVerdict) {
      sourceVerdict.textContent = violation !== null ? `violated at t=${tick}` : "checked";
      markSourceWarn(sourceVerdict, violation !== null);
    }
  }

  function reset() {
    orders = [];
    tick = 0;
    spawned = 0;
    violation = null;
    render();
  }

  stepButton.addEventListener("click", () => {
    if (done()) return;
    tick += 1;
    const next = orders.map((order) => {
      if (order.live) return order;
      const atGate = GATE_STAGES[order.stage] === "gate";
      if (atGate && gated && !order.signed) return order;
      const stage = Math.min(order.stage + 1, GATE_STAGES.length - 1);
      const live = GATE_STAGES[stage] === "broker";
      if (live && !order.signed && violation === null) violation = order.id;
      return { ...order, stage, live };
    });
    if (spawned < ORDER_COUNT) {
      next.push({ id: spawned + 1, stage: 0, signed: false, live: false });
      spawned += 1;
    }
    orders = next;
    render();
  });

  replayButton.addEventListener("click", reset);
  modeButtons.forEach((button) => button.addEventListener("click", () => {
    gated = button.dataset.mode === "gated";
    reset();
  }));

  render();
}

const EVAL_CASES = [
  { prompt: "summarize q3 campaign performance", score: 0.92 },
  { prompt: "draft a segment for lapsed customers", score: 0.88 },
  { prompt: "what does the holdout flag do?", score: 0.84 },
  { prompt: "link this audience to the email task", score: 0.9 },
  { prompt: "summarize a report that failed to load", score: 0.41 },
  { prompt: "explain scheduled vs. triggered runs", score: 0.86 },
  { prompt: "how do i exclude test users?", score: 0.83 },
  { prompt: "compare open rates across two sends", score: 0.89 },
];
const PASS_AT = 0.8;

function initEvals(root) {
  const runButton = $("[data-run]", root);
  const nextButton = $("[data-next]", root);
  const shrinkButton = $("[data-shrink]", root);
  const resetButton = $("[data-reset]", root);
  const status = $("[data-status]", root);
  const casesEl = $("[data-cases]", root);
  const verdict = $("[data-verdict]", root);
  const scoreNote = $("[data-score-note]", root);
  const assertNote = $("[data-assert-note]", root);
  if (!runButton || !casesEl) return;

  let shown = 0;
  let shrunk = false;
  let running = false;
  let timer = null;

  const failedIndex = () => EVAL_CASES.slice(0, shown).findIndex((test) => test.score < PASS_AT);

  function rowWarn(element, warn) {
    element?.closest(".row")?.classList.toggle("warn", warn);
  }

  function render() {
    const failed = failedIndex();
    runButton.disabled = shown >= EVAL_CASES.length || running;
    nextButton.disabled = shown >= EVAL_CASES.length;
    shrinkButton.disabled = failed === -1 || shrunk;
    resetButton.disabled = shown === 0;
    status.innerHTML = failed >= 0
      ? `· pass ≥ ${PASS_AT.toFixed(2)} · <span class="bad">case ${failed + 1} failed</span>`
      : `· pass ≥ ${PASS_AT.toFixed(2)} · ${shown}/${EVAL_CASES.length} cases`;

    $$(".case", casesEl).forEach((node) => node.remove());
    const empty = $(".empty", casesEl);
    EVAL_CASES.slice(0, shown).forEach((test, index) => {
      const row = document.createElement("div");
      row.className = ["case", "run", test.score < PASS_AT ? "fail" : ""].join(" ").trim();
      const prompt = shrunk && index === failed ? 'summarize a report that "failed to load"' : test.prompt;
      row.innerHTML = `<span class="cid">case ${index + 1}</span><span class="prompt"></span><span class="score"><i style="width:${test.score * 100}%"></i></span><span class="pts">${test.score.toFixed(2)}</span>`;
      $(".prompt", row).textContent = prompt;
      casesEl.insertBefore(row, empty || null);
    });
    if (empty) empty.hidden = shown !== 0;

    verdict.hidden = !(failed >= 0);
    if (failed >= 0 && !shrunk) {
      verdict.innerHTML = `<span class="v bad">assertion_failed:</span> 0.41 &lt; 0.80 — the agent invented a summary for a report that never loaded. shrinking to minimal repro…`;
    } else if (shrunk) {
      verdict.innerHTML = `<span class="v ok">minimal repro:</span> any prompt containing <span class="stamp warn">failed to load</span> makes the agent hallucinate content instead of reporting the error.`;
    } else {
      verdict.textContent = "";
    }

    if (scoreNote) {
      scoreNote.textContent = failed >= 0 ? `case ${failed + 1}: 0.41` : "llm-as-a-judge";
      rowWarn(scoreNote, failed >= 0);
    }
    if (assertNote) {
      assertNote.textContent = failed >= 0 ? "assertion_failed: 0.41 < 0.80" : "always true, allegedly";
      rowWarn(assertNote, failed >= 0);
    }
  }

  function reveal() {
    if (shown < EVAL_CASES.length) {
      shown += 1;
      render();
    }
    if (shown >= EVAL_CASES.length && timer) {
      clearInterval(timer);
      timer = null;
      running = false;
      render();
    }
  }

  runButton.addEventListener("click", () => {
    if (running || shown >= EVAL_CASES.length) return;
    running = true;
    render();
    timer = setInterval(reveal, 420);
  });
  nextButton.addEventListener("click", reveal);
  shrinkButton.addEventListener("click", () => {
    if (failedIndex() === -1) return;
    shrunk = true;
    render();
  });
  resetButton.addEventListener("click", () => {
    if (timer) clearInterval(timer);
    timer = null;
    running = false;
    shown = 0;
    shrunk = false;
    render();
  });

  render();
}

const FLEET = [
  ["KESTREL", "typed spatial core — geometry, projections, indexing", "fleet/kestrel-core", "typed core landed"],
  ["MAGPIE", "plugin sdk + runtime — host ABI, capability gates", "fleet/magpie-sdk", "sdk runtime landed"],
  ["HERON", "streaming ingestion — sources, parsers, backpressure", "fleet/heron-ingest", "ingestion fabric landed"],
  ["OTTER", "persistence — postgres, migrations, spatial indexes", "fleet/otter-store", "persistence layer landed"],
  ["FINCH", "realtime api — axum http + websocket fan-out", "fleet/finch-api", "realtime api landed"],
  ["LARK", "wasm bindings — browser client parity", "fleet/lark-wasm", "wasm parity landed"],
  ["WREN", "integration tests — cross-workspace fixtures", "fleet/wren-tests", "cross-workspace gates"],
  ["ROOK", "review + merge — pr triage, conflict arbitration", "fleet/rook-review", "merge arbitration"],
  ["JAY", "docs + diagrams — workspace guide, module maps", "fleet/jay-docs", "workspace guide landed"],
];

function initFleet(root) {
  const cells = $$("[data-bird]", root);
  const cs = $("[data-d-cs]", root);
  const mandate = $("[data-d-mandate]", root);
  const branch = $("[data-d-branch]", root);
  const out = $("[data-d-out]", root);
  if (!cells.length || !cs) return;

  const select = (index) => {
    const bird = FLEET[index];
    cells.forEach((cell, i) => {
      cell.classList.toggle("on", i === index);
      cell.setAttribute("aria-pressed", String(i === index));
    });
    cs.textContent = `${bird[0]}-${index + 1}`;
    mandate.textContent = bird[1];
    branch.textContent = bird[2];
    out.textContent = bird[3];
  };

  cells.forEach((cell, index) => cell.addEventListener("click", () => select(index)));
}

const TURN_ORDER = [3, 1, 2, 1, 2, 3, 1, 2, 1, 2, 4, 6, 7];
const CYCLE_AGENTS = {
  1: ["Coder", "code writer", "Receives one instruction per turn from its brain and implements it directly — writes/edits files, runs commands, runs tests. The only agent allowed to write source code.", "RESULT: Status / Changed / Issues"],
  2: ["Reviewer", "output reviewer / next steps", "Each turn, inspects the files Agent 1 just changed and runs checks (compile, tests, grep) to verify the work landed correctly. Proposes specific fixes with file:line references.", "REVIEW: Verdict / Findings + NEXT STEPS: 1-3"],
  3: ["Director", "project director", "Owns project direction against the original prompt. Compares progress vs. goal each turn, cuts scope creep, re-prioritizes, and assigns concrete tasks to specific agents. Excluded from concurrency — it needs full sequential context.", "DIRECTION: Milestone / Priorities 1-3 + owners / Risks"],
  4: ["Quality", "quality & longevity", "Owns durability: tests, architecture health, tech debt, security, and docs. Audits code quality and ranks findings by severity with concrete remediation steps for Agent 1.", "QUALITY REPORT: Status / Findings [CRITICAL|HIGH|MEDIUM] / Tests needed"],
  6: ["Documentation", "documentation", "Owns project documentation — README.md, ARCHITECTURE.md, CHANGELOG.md, and per-module docs in docs/. Makes the codebase self-documenting so any new agent can understand it by reading the docs.", "DOCS: Updated / Summary / Gaps"],
  7: ["Ideas", "ideas & objectives", "The creative engine — proposes 2-4 new ideas per turn (features, improvements, experiments, research directions), appends them to .autopilot/ideas.md, and injects the top pick into the team log for the Director to prioritize.", "IDEAS: 1-3 titled ideas + TOP PICK"],
};
const CONCURRENT_PAIRS = { 1: [2, 4], 6: [7] };

function initCycle(root) {
  const play = $("[data-play]", root);
  const turns = $$("[data-turn]", root);
  const title = $("[data-d-title]", root);
  const role = $("[data-d-role]", root);
  const purpose = $("[data-d-purpose]", root);
  const pair = $("[data-d-pair]", root);
  const pairNames = $("[data-d-pair-names]", root);
  const contract = $("[data-d-contract]", root);
  const tokens = $$("[data-tok]", root);
  if (!play || !turns.length || !title) return;

  let turn = 0;
  let playing = false;
  let timer = null;

  function render() {
    const agentNo = TURN_ORDER[turn];
    const agent = CYCLE_AGENTS[agentNo];
    turns.forEach((button, index) => {
      button.classList.toggle("on", index === turn);
      button.classList.toggle("seen", index < turn);
    });
    tokens.forEach((token, index) => {
      token.classList.toggle("stamp", index === turn);
      token.classList.toggle("tk-n", index !== turn);
    });
    title.textContent = `turn ${turn + 1} · agent ${agentNo} — ${agent[0]}`;
    role.textContent = agent[1];
    purpose.textContent = agent[2];
    const companions = CONCURRENT_PAIRS[agentNo] || [];
    pair.hidden = companions.length === 0;
    pairNames.textContent = companions.map((n) => CYCLE_AGENTS[n][0]).join(", ");
    contract.textContent = `contract: ${agent[3]}`;
    play.textContent = playing ? "pause" : "play";
  }

  function stop() {
    playing = false;
    if (timer) clearInterval(timer);
    timer = null;
    render();
  }

  play.addEventListener("click", () => {
    playing = !playing;
    if (playing) {
      timer = setInterval(() => {
        turn = (turn + 1) % TURN_ORDER.length;
        render();
      }, 900);
    } else if (timer) {
      clearInterval(timer);
      timer = null;
    }
    render();
  });

  turns.forEach((button, index) => button.addEventListener("click", () => {
    stop();
    turn = index;
    render();
  }));

  render();
}

const islands = {
  "hero-tabs": initTabs,
  "metric-tabs": initTabs,
  work: initWork,
  gate: initGate,
  evals: initEvals,
  fleet: initFleet,
  cycle: initCycle,
  stack: initStack,
  contact: () => {},
};

function hydrate(root) {
  if (root.dataset.islReady) return;
  root.dataset.islReady = "true";
  islands[root.dataset.isl]?.(root);
}

function boot() {
  initCopyButtons();
  initScrollSpy();

  const roots = $$("[data-isl]");
  const immediate = roots.filter((root) => root.dataset.islOn === "load");
  const nearby = roots.filter((root) => root.dataset.islOn !== "load");
  immediate.forEach(hydrate);

  if (!("IntersectionObserver" in window)) {
    nearby.forEach(hydrate);
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      hydrate(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "420px 0px" });
  nearby.forEach((root) => observer.observe(root));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
