import type { ExperienceEntry } from "./types";

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "sas",
    company: "SAS",
    role: "Technical Intern, CI360 Evolving AI Team",
    location: "Cary, NC",
    dates: "Jun 2022 - Present",
    summary:
      "Agentic AI, GenAI quality engineering, cloud infrastructure, and full-stack development for the Customer Intelligence 360 platform.",
    highlights: [
      "Architected a multi-agent orchestration system where a supervisor agent delegates to specialized sub-agents that create and link CI360 objects",
      "Built an AI-first sandbox web UI to operate CI360 end to end through the agent",
      "Designed the team's GenAI quality strategy on DeepEval with LLM-as-a-judge metrics",
      "Built a Click CLI over internal CI360 REST APIs — adopted by 50+ developers, cut API interaction time 80%",
      "Deployed enterprise Selenium Grid on Kubernetes/Helm and Terraform QA infrastructure on AWS via GitHub Actions",
      "Shipped SplitStation, a Flask app for production deployment segment control, on AWS and Azure with CloudFormation",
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
    ],
  },
  {
    id: "aoit",
    company: "AOIT",
    role: "Honors Program Graduate",
    location: "Holly Springs, NC",
    dates: "Aug 2018 - Jun 2022",
    summary:
      "Completed AOIT Honors Program with focus on IT, web development, and CS fundamentals.",
    highlights: [
      "Adobe Dreamweaver CS5 cert",
      "Microsoft PowerPoint 2019 cert",
      "Microsoft Word 2019 cert",
      "Foundation in web development/networking/IT",
    ],
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Adobe Dreamweaver",
      "Networking",
      "IT Systems",
    ],
  },
];
