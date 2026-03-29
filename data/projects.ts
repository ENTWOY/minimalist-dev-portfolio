export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Kairos — Time Tracking SaaS",
    description:
      "A minimalist time tracking app for freelancers with invoicing, analytics, and client management.",
    longDescription:
      "Built with Next.js, Prisma, and Stripe. Supports multi-currency invoicing, real-time collaboration, and PDF export. Acquired 800+ users within the first 3 months of launch.",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe", "PostgreSQL"],
    imageUrl: "https://picsum.photos/seed/kairos/800/450",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    id: "proj-2",
    title: "Nori — Design System",
    description:
      "An open-source React component library following Japanese wabi-sabi design principles.",
    longDescription:
      "50+ accessible components built with Radix UI and Tailwind CSS. Zero-runtime styling approach with full TypeScript support and Storybook documentation. 1.2k GitHub stars.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Storybook"],
    imageUrl: "https://picsum.photos/seed/nori/800/450",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "proj-3",
    title: "Meridian — API Gateway",
    description:
      "A lightweight API gateway with rate limiting, auth, and request transformation built in Go.",
    longDescription:
      "Handles 10k+ req/s on a single VPS. Features JWT authentication, per-key rate limiting with Redis, and a web dashboard for configuration. Used in production by 3 startups.",
    tags: ["Go", "Redis", "Docker", "PostgreSQL"],
    imageUrl: "https://picsum.photos/seed/meridian/800/450",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "proj-4",
    title: "Waypoint — Travel Planner",
    description:
      "AI-assisted travel planning app that generates personalised itineraries from natural language input.",
    longDescription:
      "Integrates with OpenAI GPT-4o for itinerary generation and Google Maps for place details. PWA-first with offline support via service workers. Featured in Product Hunt.",
    tags: ["React", "Node.js", "OpenAI", "Google Maps API", "PWA"],
    imageUrl: "https://picsum.photos/seed/waypoint/800/450",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: false,
  },
];
