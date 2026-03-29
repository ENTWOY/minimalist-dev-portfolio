export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI",
      "Zustand",
      "React Query",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      "Node.js",
      "Go",
      "Python",
      "REST APIs",
      "GraphQL",
      "PostgreSQL",
      "Redis",
      "Prisma",
    ],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    skills: [
      "AWS",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Linux",
      "Nginx",
      "Terraform",
    ],
  },
  {
    id: "tools",
    label: "Tools & Practices",
    skills: [
      "Git",
      "Storybook",
      "Figma",
      "Jest",
      "Playwright",
      "Agile / Scrum",
      "Technical Writing",
    ],
  },
];
