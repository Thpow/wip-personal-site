import type { Project, ProjectCategory } from "./types";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "infrastructure",
  "web",
  "devtools",
  "ai",
  "mobile",
];

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  infrastructure: "Infrastructure",
  web: "Web",
  devtools: "Dev Tools",
  ai: "AI",
  mobile: "Mobile",
};

export const PROJECTS: Project[] = [
  {
    id: "devin-autopilot",
    title: "Devin Autopilot",
    category: "ai",
    summary:
      "Autonomous 24/7 AI software team — a never-stopping orchestrator of role-specialized agents.",
    tech: ["Python", "Agent Client Protocol", "JSON-RPC", "LLM agents"],
    features: [
      "Six role-specialized agents (Coder, Reviewer, Director, Quality, Documentation, Ideas) across 12 concurrent LLM sessions on a fixed 13-turn cycle",
      "Each agent paired with a 'brain' session composing instructions from a shared team log",
      "Typed failure recovery, crash detection with bulk restart, periodic self-re-exec, and automatic model fallback",
    ],
    challenges: [
      "Engineering for fully unattended operation over days",
      "Coordinating concurrent sessions with shared memory and review gates",
    ],
    outcomes: [
      "~30% throughput gain per cycle from read-only companion agents",
      "Autonomously designed, built, and documented thomaspowell.dev",
    ],
  },
  {
    id: "geospatial-intelligence-platform",
    title: "Real-Time Geospatial Intelligence Platform",
    category: "ai",
    summary:
      "Private project — a parallel AI agent fleet that translated a TypeScript globe-based intelligence platform into a modular Rust workspace.",
    tech: ["Rust", "Axum", "WebSockets", "WASM", "PostgreSQL"],
    features: [
      "Fleet of up to 9 parallel AI coding agents with callsigns, scoped mandates, and isolated git workspaces",
      "Coordination through GitHub Discussions and pull requests",
      "Modular Rust workspace: typed spatial core, plugin SDK/runtime, streaming ingestion, persistence, realtime HTTP/WebSocket API",
    ],
    challenges: [
      "Keeping parallel agents consistent across a shared codebase",
      "Porting a live TypeScript platform with full parity",
    ],
    outcomes: ["570+ commits and 230+ automated tests in 4 days"],
  },
  {
    id: "vigilance-analytics-options-desk",
    title: "Enterprise Vigilance Analytics Platform with Autonomous Options Desk",
    category: "ai",
    summary:
      "Private project — an enterprise analytics product with a multi-agent trading desk that paper-trades autonomously.",
    tech: ["Rust", "WASM", "PostgreSQL", "MCP"],
    features: [
      "Cohesive design system and an ingestion fabric spanning thousands of open data sources",
      "MCP server surface for AI tools and an audit-first broker execution runtime",
      "Multi-agent trading desk (researcher, analyst, trader, risk officer) sharing git-tracked memory — hypothesis ledger, journals, scorecards",
      "Paper-trades autonomously with human approval required for every live order",
    ],
    challenges: [
      "Evolving the platform into a cohesive enterprise analytics product",
      "Audit-first execution with a hard human-approval gate on live orders",
    ],
    outcomes: ["500+ commits and 370+ tests in 2 days"],
  },
  {
    id: "agentic-skill-demo",
    title: "Agentic Skill Demo",
    category: "ai",
    summary:
      "A/B evaluation harness that measures the impact of curated skills on AI coding agents.",
    tech: ["Python", "Agent Client Protocol"],
    features: [
      "Runs one coding prompt through two parallel agent sessions (baseline vs. curated skills) on identical sandboxes",
      "Compares tokens, cost, time, diffs, and test results",
      "Live streaming web UI for side-by-side runs",
    ],
    challenges: [
      "Isolating the skill variable across identical sandboxed runs",
      "Streaming comparative metrics in real time",
    ],
    outcomes: ["Repeatable A/B evidence for agent skill curation"],
  },
  {
    id: "ci360-multi-agent-orchestration",
    title: "CI360 Multi-Agent Orchestration & AI Sandbox UI",
    org: "SAS",
    category: "ai",
    summary:
      "Supervisor-agent orchestration of CI360 marketing objects plus an AI-first workspace to operate the platform end to end.",
    tech: ["LLM agents", "Multi-agent systems", "CI360 APIs", "DeepEval", "TypeScript"],
    features: [
      "Supervisor agent interprets natural-language requests and delegates to specialized sub-agents",
      "Sub-agents create, configure, and link CI360 marketing objects through platform APIs",
      "Single AI-first sandbox workspace replacing navigation across multiple product screens",
      "DeepEval LLM-as-a-judge metrics for repeatable, automated quality signals",
    ],
    challenges: [
      "Reliable multi-step orchestration against enterprise APIs",
      "Scoring non-deterministic agent and LLM outputs deterministically",
    ],
    outcomes: ["Team-wide GenAI quality strategy built on DeepEval"],
  },
  {
    id: "arit",
    title: "ARIT — AI Music-Video Editor",
    category: "ai",
    summary:
      "Turns a song and raw footage into a beat-synced montage via collaborating vision, lyric, editor, and critic agents.",
    tech: [
      "Python",
      "FastAPI",
      "FFmpeg",
      "Whisper",
      "Vision LLMs",
      "Embeddings",
    ],
    features: [
      "Independent vision and lyric agents interpret footage and song meaning",
      "Editor agent ranks clip-to-lyric matches; a critic agent challenges them",
      "Beam search composes a frame-accurate, beat-synced cut",
    ],
    challenges: [
      "Coordinating independent interpretation agents into one editorial decision",
      "Frame-accurate timing against audio beat structure",
    ],
    outcomes: ["Automated beat-synced music-video generation"],
  },
  {
    id: "mutacrypt",
    title: "MutaCrypt",
    category: "ai",
    summary:
      "Evolutionary strategy lab that breeds trading strategies with LLM-guided mutation.",
    tech: ["Rust", "Axum", "Rayon", "Next.js", "Three.js"],
    features: [
      "Breeds 500 strategies with a vectorized backtester",
      "LLM-guided mutation of the strategy population",
      "Live phylogeny tree visualization",
    ],
    challenges: [
      "Vectorized backtesting over a large evolving population",
      "Rendering a live phylogeny of evolving strategies",
    ],
    outcomes: ["Interactive evolutionary strategy research lab"],
  },
  {
    id: "xrpl-market-maker",
    title: "XRPL Market Maker",
    category: "devtools",
    summary:
      "DEX market-making bot delivered in gated phases from read-only logging to a mainnet gate.",
    tech: ["TypeScript", "Vitest", "SQLite"],
    features: [
      "Gated phase delivery: read-only logger, paper simulator, testnet executor, mainnet gate",
      "Automated reporting",
    ],
    challenges: [
      "Safe progression from simulation to live execution",
      "Testable DEX market-making logic",
    ],
    outcomes: ["Phase-gated mainnet readiness"],
  },
  {
    id: "fda-drug-database",
    title: "FDA Drug Database Modernization",
    category: "devtools",
    summary:
      "Containerized, reproducible SQL environment joining FDA drug datasets.",
    tech: ["MySQL", "Docker", "Jupyter"],
    features: [
      "Links DrugsFDA and FDALabel datasets across tens of thousands of product registrations",
      "Containerized, reproducible analysis environment",
    ],
    challenges: [
      "Joining heterogeneous FDA datasets at registration scale",
      "Reproducibility across machines",
    ],
    outcomes: ["Reproducible modernized FDA data environment"],
  },
  {
    id: "ciqe-dev-containers",
    title: "CIQE Development Containers",
    org: "SAS",
    category: "infrastructure",
    summary:
      "Containerization of repos/projects with CI360 team for normalized testing/dev environments.",
    tech: ["Docker", "DevContainers", "AWS", "Git", "Kubernetes", "Helm"],
    features: [
      "Reproducible DevContainer definitions per repository",
      "Normalized testing and development environments across the CI360 team",
      "Kubernetes and Helm packaging for containerized workloads",
    ],
    challenges: [
      "Aligning divergent per-repo toolchains onto one container baseline",
      "Keeping container images consistent between local development and AWS",
    ],
    outcomes: ["90% reduction in environment setup time"],
  },
  {
    id: "qegrid-selenium-grid",
    title: "QEGRID: Selenium Grid",
    org: "SAS",
    category: "infrastructure",
    summary:
      "Enterprise Selenium Grid deployment for parallel test execution.",
    tech: ["Selenium", "Docker", "Kubernetes", "Python", "Java", "AWS"],
    features: [
      "Kubernetes-hosted Selenium Grid for enterprise test workloads",
      "Parallel browser session scheduling across containerized nodes",
      "Python and Java test client integration",
    ],
    challenges: [
      "Scaling browser nodes reliably under concurrent test load",
      "Operating grid infrastructure on Kubernetes and AWS",
    ],
    outcomes: ["70% faster test execution", "100+ concurrent tests"],
  },
  {
    id: "splitstation",
    title: "SplitStation: Internal Webapp Tool",
    org: "SAS",
    category: "web",
    summary:
      "Full-stack webapp for controlling production deployment segments.",
    tech: [
      "Flask",
      "Python",
      "HTML/CSS/JS",
      "Docker",
      "AWS",
      "Azure",
      "CloudFormation",
      "Split.io",
    ],
    features: [
      "Web interface for managing production deployment segments",
      "Split.io integration for segment control",
      "Containerized deployment across AWS and Azure with CloudFormation",
    ],
    challenges: [
      "Safely exposing production segment controls through a web UI",
      "Supporting deployment across two cloud providers",
    ],
    outcomes: ["100% adoption by QA team"],
  },
  {
    id: "ci360-cli",
    title: "CI360: Command Line Tool",
    org: "SAS",
    category: "devtools",
    summary: "Enterprise CLI tool for internal APIs with automatic proxying.",
    tech: ["Python", "Click", "REST APIs", "Docker", "AWS"],
    features: [
      "Click-based command surface over internal CI360 REST APIs",
      "Automatic proxying so developers avoid manual request setup",
      "Containerized distribution for consistent developer usage",
    ],
    challenges: [
      "Abstracting varied internal API surfaces behind one coherent CLI",
      "Handling proxy and authentication paths transparently",
    ],
    outcomes: [
      "80% reduction in API interaction time",
      "Adopted by 50+ developers",
    ],
  },
  {
    id: "spotify-playlist-builder",
    title: "Spotify Playlist Builder",
    category: "web",
    summary:
      "Award-winning web app with swipe-based interface, built at UNC Charlotte AxeHack.",
    tech: ["Python", "Flask", "HTML", "CSS", "JavaScript", "Spotify API"],
    features: [
      "Swipe-based interface for curating tracks",
      "Spotify API integration for playlist creation",
      "Flask backend serving the web client",
    ],
    challenges: [
      "Designing a swipe interaction model for the web",
      "Building and shipping within a hackathon time window",
    ],
    outcomes: ["Second Place", "Golden Hack Award"],
  },
  {
    id: "qa-infrastructure-automation",
    title: "QA Infrastructure & Automation",
    org: "SAS",
    category: "infrastructure",
    summary:
      "Comprehensive automation tools, web apps, and cloud infrastructure for CI360 QA.",
    tech: [
      "Python",
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "S3",
    ],
    features: [
      "Terraform-defined cloud infrastructure for QA workloads",
      "GitHub Actions pipelines driving automated test runs",
      "S3-backed artifact and asset storage",
    ],
    challenges: [
      "Maintaining infrastructure-as-code across an enterprise QA estate",
      "Coordinating automation between Kubernetes workloads and CI pipelines",
    ],
    outcomes: ["95% test automation coverage"],
  },
  {
    id: "paper-trading-app",
    title: "Paper Trading Competition App",
    category: "mobile",
    summary:
      "Mobile app for simulated stock trading competitions, deployed to App Store.",
    tech: ["Swift", "Python", "REST APIs", "Market Data APIs"],
    features: [
      "Simulated stock trading with competition scoring",
      "Market data API integration for live pricing",
      "Native Swift client shipped to the App Store",
    ],
    challenges: [
      "Integrating real-time market data into a mobile client",
      "Meeting App Store release requirements",
    ],
    outcomes: ["Real-time market data", "Competition platform"],
  },
  {
    id: "commoncare",
    title: "CommonCare",
    category: "web",
    summary:
      "Team-built healthcare app for appointment booking and biomarker trend tracking.",
    tech: ["React", "Vite", "Flask", "PostgreSQL"],
    features: [
      "Appointment booking and biomarker trend tracking",
      "Deployed on GitHub Pages and Railway",
    ],
    challenges: [
      "Coordinating a full-stack build across a team",
      "Visualizing longitudinal biomarker data",
    ],
    outcomes: ["Working healthcare app deployed to production hosts"],
  },
  {
    id: "data-science-studies",
    title: "Data Science & Algorithmic Trading",
    category: "devtools",
    summary:
      "A collection of quantitative and machine-learning studies in finance and people analytics.",
    tech: ["Python", "pandas", "scikit-learn", "Regression"],
    features: [
      "S&P 500 15-minute return regression",
      "Ticker clustering",
      "Employee-retention prediction",
      "IMC Prosperity 2025 algorithmic trading challenge",
    ],
    challenges: [
      "Extracting signal from high-frequency market data",
      "Modeling noisy, imbalanced real-world datasets",
    ],
    outcomes: ["Portfolio of applied data-science and quant work"],
  },
  {
    id: "genai-test-strategy",
    title: "GenAI Test Strategy (DeepEval)",
    org: "SAS",
    category: "ai",
    summary:
      "GenAI testing strategy using DeepEval framework for evaluating LLM outputs.",
    tech: ["Python", "DeepEval", "LLMs", "Prompt Engineering"],
    features: [
      "DeepEval-based evaluation harness for LLM outputs",
      "Prompt engineering practices folded into the test strategy",
      "Repeatable quality metrics for generative features",
    ],
    challenges: [
      "Defining deterministic quality signals for non-deterministic outputs",
      "Establishing evaluation standards where none previously existed",
    ],
    outcomes: ["Automated LLM testing", "Standardized AI quality metrics"],
  },
];
