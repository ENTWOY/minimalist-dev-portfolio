export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  achievements: string[];
  tags: string[];
}

export const experience: Experience[] = [
  {
    id: "exp-1",
    role: "Senior Full Stack Engineer",
    company: "Luminary Labs",
    companyUrl: "https://example.com",
    location: "Remote",
    startDate: "Jan 2023",
    endDate: "Present",
    description:
      "Lead development of a SaaS analytics platform serving 50k+ monthly active users.",
    achievements: [
      "Architected a real-time data pipeline reducing report load times by 68%",
      "Led migration from REST to GraphQL, improving DX across 4 frontend teams",
      "Mentored 3 junior engineers; introduced structured code review practices",
      "Drove adoption of feature flags, enabling safer continuous deployment",
    ],
    tags: ["TypeScript", "React", "Node.js", "GraphQL", "PostgreSQL", "AWS"],
  },
  {
    id: "exp-2",
    role: "Frontend Engineer",
    company: "Mosaic Studio",
    companyUrl: "https://example.com",
    location: "Tokyo, Japan",
    startDate: "Apr 2021",
    endDate: "Dec 2022",
    description:
      "Developed consumer-facing products for e-commerce clients across Japan and SEA.",
    achievements: [
      "Built a headless commerce storefront; achieved 97 Lighthouse performance score",
      "Created a shared component library adopted by 6 internal projects",
      "Reduced bundle size by 40% through code splitting and lazy loading strategy",
      "Collaborated with UX team to implement an accessible design system (WCAG 2.1 AA)",
    ],
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Storybook"],
  },
  {
    id: "exp-3",
    role: "Software Developer",
    company: "Orbit Systems",
    companyUrl: "https://example.com",
    location: "Singapore",
    startDate: "Jul 2019",
    endDate: "Mar 2021",
    description:
      "Built internal tools and dashboards for a fintech startup in the lending space.",
    achievements: [
      "Developed a loan origination dashboard processing $2M+ in monthly loan volume",
      "Integrated third-party KYC APIs reducing manual review workload by 55%",
      "Wrote comprehensive unit and integration test suites; raised coverage to 82%",
    ],
    tags: ["React", "Python", "Django", "PostgreSQL", "Docker"],
  },
];
