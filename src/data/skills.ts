import type { SkillCategory } from "./types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    label: "AI / Agents",
    description:
      "Multi-agent orchestration, LLM agent engineering, and GenAI quality evaluation.",
    skills: [
      { name: "Multi-Agent Orchestration", level: 95 },
      { name: "LLM Agents & Tool Use", level: 95 },
      { name: "Agent Client Protocol", level: 85 },
      { name: "DeepEval", level: 90 },
      { name: "LLM-as-a-Judge Evaluation", level: 90 },
      { name: "Prompt Engineering", level: 85 },
      { name: "scikit-learn", level: 75 },
      { name: "pandas", level: 80 },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    description: "Primary implementation languages across systems, web, and data.",
    skills: [
      { name: "Python", level: 95 },
      { name: "TypeScript / JavaScript", level: 88 },
      { name: "Rust", level: 80 },
      { name: "SQL", level: 82 },
      { name: "Java", level: 70 },
      { name: "Swift", level: 68 },
      { name: "SAS", level: 75 },
    ],
  },
  {
    id: "cloud",
    label: "Cloud / DevOps",
    description:
      "Container orchestration, cloud infrastructure, and CI/CD pipelines.",
    skills: [
      { name: "AWS", level: 85 },
      { name: "Azure", level: 72 },
      { name: "Docker", level: 90 },
      { name: "Kubernetes", level: 85 },
      { name: "Helm", level: 80 },
      { name: "Terraform", level: 80 },
      { name: "CloudFormation", level: 75 },
      { name: "GitHub Actions", level: 88 },
      { name: "Cloudflare", level: 78 },
    ],
  },
  {
    id: "web",
    label: "Web / Data",
    description: "Full-stack frameworks, realtime systems, and data stores.",
    skills: [
      { name: "React", level: 82 },
      { name: "Next.js", level: 78 },
      { name: "Qwik", level: 75 },
      { name: "Flask", level: 85 },
      { name: "Axum", level: 80 },
      { name: "Three.js", level: 75 },
      { name: "PostgreSQL", level: 82 },
      { name: "MySQL", level: 75 },
    ],
  },
];
