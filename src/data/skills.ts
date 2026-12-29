// src/data/skills.ts
import {
  Code2,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "HTML & CSS",
      "Vite",
      "PWA / Offline-first",
    ],
  },
  {
    title: "Backend & Data",
    icon: Database,
    skills: [
      "Python",
      "Supabase",
      "PostgreSQL",
      "REST APIs",
      "Africa's Talking (SMS)",
      "M-Pesa Integration",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    skills: ["Git & GitHub", "Docker", "Nginx", "Linux", "VS Code"],
  },
];
