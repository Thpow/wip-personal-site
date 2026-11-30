import type { SkillCategory } from "./types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    label: "AI / Agents",
    description:
      "Multi-agent orchestration, LLM agent engineering, and GenAI quality evaluation.",
    skills: [
      { name: "Multi-Agent Orchestration" },
      { name: "LLM Agents & Tool Use" },
      { name: "Agent Client Protocol" },
      { name: "DeepEval" },
      { name: "LLM-as-a-Judge Evaluation" },
      { name: "Prompt Engineering" },
      { name: "scikit-learn" },
      { name: "pandas" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    description: "Primary implementation languages across systems, web, and data.",
    skills: [
      { name: "Python" },
      { name: "TypeScript / JavaScript" },
      { name: "Rust" },
      { name: "SQL" },
      { name: "Java" },
      { name: "Swift" },
      { name: "SAS" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud / DevOps",
    description:
      "Container orchestration, cloud infrastructure, and CI/CD pipelines.",
    skills: [
      { name: "AWS" },
      { name: "Azure" },
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Helm" },
      { name: "Terraform" },
      { name: "CloudFormation" },
      { name: "GitHub Actions" },
      { name: "Cloudflare" },
    ],
  },
  {
    id: "web",
    label: "Web / Data",
    description: "Full-stack frameworks, realtime systems, and data stores.",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Qwik" },
      { name: "Flask" },
      { name: "Axum" },
      { name: "Three.js" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
    ],
  },
];
