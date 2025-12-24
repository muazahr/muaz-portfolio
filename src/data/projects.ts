export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  stack: string[];
  links: { label: string; url: string }[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "esimedia",
    title: "ESIMedia",
    subtitle: "Full-stack media platform (Netflix-like).",
    stack: ["React", "TypeScript", "Vite", "Spring Boot (multi-module)", "MongoDB", "JaCoCo"],
    links: [
      { label: "Frontend repo", url: "https://github.com/ISO-2526/ESIMedia_FE" },
      { label: "Backend repo", url: "https://github.com/ISO-2526/ESIMedia_BE" }
    ],
    highlights: [
      "Modular backend structure (users/content/common).",
      "Testing + consolidated coverage reporting.",
      "Environment-based API configuration from the frontend."
    ]
  },
  {
    slug: "esimedia-maintenance",
    title: "ESIMEDIA_G1",
    subtitle: "Software maintenance project.",
    stack: ["Java", "JavaScript", "Docker", "Pipelines/CI"],
    links: [{ label: "Repo", url: "https://github.com/ISO-2526/ESIMEDIA_G1" }],
    highlights: [
      "Worked in a multi-contributor repository.",
      "Improved runnability and developer experience.",
      "Hands-on with Docker and pipeline configuration."
    ]
  },
  {
    slug: "dualyapp",
    title: "DualyApp",
    subtitle: "Mobile marketplace concept (architecture & MVP planning).",
    stack: ["React Native (planned)", "NestJS (planned)", "PostgreSQL/Prisma (planned)"],
    links: [{ label: "Repo", url: "https://github.com/muazahr/DualyApp" }],
    highlights: [
      "Product thinking: MVP scope, roles, and flows.",
      "Architecture-first approach.",
      "Roadmap for implementation."
    ]
  }
];
