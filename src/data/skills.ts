import type { SkillCategory, SoftSkill } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    title: "Database",
    skills: ["Supabase", "MongoDB", "PostgreSQL", "SQL"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Vercel", "Postman"],
  },
];

export const softSkills: SoftSkill[] = [
  {
    title: "Communication",
    description:
      "Explaining technical decisions clearly to both developers and non-technical stakeholders.",
  },
  {
    title: "Problem Solving",
    description:
      "Breaking down complex issues into manageable steps and debugging methodically.",
  },
  {
    title: "Team Collaboration",
    description:
      "Working closely with designers, backend engineers, and product teams to ship features.",
  },
  {
    title: "Adaptability",
    description:
      "Picking up new tools, frameworks, and workflows quickly in a fast-moving startup.",
  },
  {
    title: "Time Management",
    description:
      "Prioritizing tasks and meeting deadlines across multiple ongoing projects.",
  },
  {
    title: "Attention to Detail",
    description:
      "Catching edge cases and inconsistencies before they reach production.",
  },
];
