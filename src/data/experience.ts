import type { ExperienceEntry } from "./types";

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "sas",
    company: "SAS",
    role: "Associate Software Engineer, Customer Intelligence 360 (Evolving AI Team)",
    location: "Cary, NC",
    dates: "Jun 2022 - Present",
    summary:
      "Agentic AI, GenAI quality engineering, cloud infrastructure, and full-stack development for the Customer Intelligence 360 platform.",
    highlights: [
      "Architected a multi-agent orchestration system where a supervisor agent interprets natural-language requests and delegates to specialized sub-agents that create, configure, and link CI360 marketing objects through platform APIs",
      "Built a modern AI-first web interface — a single sandbox workspace to explore and operate CI360 end to end through the agent",
      "Designed the team's GenAI quality strategy on DeepEval — LLM-as-a-judge metrics for repeatable, automated quality signals on non-deterministic behavior",
      "Deployed an enterprise Selenium Grid on Kubernetes/Helm and Terraform-defined QA infrastructure on AWS driven by GitHub Actions; standardized team environments with DevContainers",
      "Shipped SplitStation, a Flask app for controlling production deployment segments via Split.io, containerized across AWS and Azure with CloudFormation",
    ],
    tech: [
      "Multi-agent systems",
      "LLM agents",
      "DeepEval",
      "Python",
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "Flask",
      "Selenium",
      "Helm",
      "GitHub Actions",
      "DevContainers",
      "CloudFormation",
      "Split.io",
    ],
  },
];
