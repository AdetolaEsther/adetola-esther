import type { Experience, Project } from "@/types/content";

export const profile = {
  role: "ADETOLA / Software Engineer",
  years: "03+ Years Experience",
  headline: {
    before: "Building thoughtful",
    accent: "digital experiences",
    after: "with engineering precision."
  },
  summary: "Frontend engineer with 3+ years of experience building web applications, product interfaces, and internal tools. Passionate about scalable architecture, thoughtful user experiences, and growing beyond the frontend. Open to frontend and full-stack engineering opportunities.", aboutTitle: "Practice & Perspective",
  aboutNote: "systems thinker, detail obsessed",
  about: "I'm a software engineer with 3+ years of experience building web applications, primarily with React, TypeScript, and Next.js. I enjoy turning complex ideas into thoughtful, accessible interfaces and building products that are as functional as they are intuitive.",

  aside: "Beyond code, I'm a writer, an enthusiastic food lover, and someone with too many interests to count. I enjoy reading, exploring ideas, watching films, and finding creative ways to bring things to life.",
  stats: [
    { value: "03+", label: "Years Engineering" },
    { value: "10+", label: "Production Launches" },
    { value: "03", label: "Design Systems Led" },
  ],
  stackNote: "Technologies arranged by how I use them to take ideas from architecture to production.",
  projectsNote: "hover to inspect architecture notes",
  contact: {
    before: "Let’s build something", accent: "intentional", after: "together.",
    body: "Whether you are hiring for a product engineering team or want to collaborate on a thoughtful web experience, my inbox is always open.",
  },
  footerNote: "there is more beyond the workshop",
};

export const stack = [
  {
    title: "Frontend & UI",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Material UI",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    title: "State & Data",
    items: [
      "Redux Toolkit",
      "RTK Query",
      "REST APIs",
      "Axios",
    ],
  },
  {
    title: "Backend & Learning",
    items: [
      "Go",
      "Node.js",
      "MongoDB",
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      "Git",
      "GitHub",
      "Figma",
      "Vercel",
    ],
  },
];


export const projects: Project[] = [
  {
    id: "wawe",
    title: "What Are We Eating?",
    kind: "Personal Project",
    year: "2026",
    summary:
      "An AI-powered meal discovery app that suggests meals based on available ingredients, food preferences, and personal goals. Features personalized meal suggestions and pantry management, making meal planning more accessible and culturally relevant.",
    role:
      "Built an AI-powered meal discovery experience with personalized recommendations and pantry management.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "Anthropic API",
      "Google Gemini",
    ],
    image: "/wawe.png",
    url: "https://what-are-eating.vercel.app/",
    repoUrl: "https://github.com/AdetolaEsther/WAWE",
  },
  {
    id: "holyfield",
    title: "Holyfield Medical Clinic",
    kind: "Healthcare Platform",
    year: "2026",
    summary:
      "A hospital management platform designed to streamline appointment scheduling, patient records, and administrative workflows through responsive interfaces and reusable frontend components.",
    role:
      "Developed responsive frontend interfaces and reusable components for healthcare management workflows.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    image: "/Screenshot 2026-05-13 at 3.54.58 AM.png",
    url: "https://holyfield-system.vercel.app/",
    repoUrl: "https://github.com/AdetolaEsther/Holyfield-system",
  },
  {
    id: "habitat",
    title: "Habitat",
    kind: "Web Application",
    year: "2025",
    summary:
      "A habit-tracking platform combining personal progress tracking, community engagement, and guided onboarding in an interactive, responsive experience.",
    role:
      "Built reusable UI components, responsive layouts, and interactive onboarding experiences.",
    stack: [
      "React",
      "Next.js",
      "Material UI",
      "TypeScript",
      "Framer Motion",
      "Driver.js",
    ],
    image: "/Habitat.png",
    url: "https://habitat-chi.vercel.app/",
    repoUrl: "https://github.com/AdetolaEsther/Habitat",
  },
  {
    id: "sheylightdey",
    title: "SheyLightDey",
    kind: "Civic Tech / Personal Project",
    year: "2026",
    summary:
      "A community-powered electricity tracking platform built to help Lagos residents check power availability in their areas before making plans. Combines location-based light updates, community reports, and area-level reliability insights to make electricity information more accessible.",
    role:
      "Designed and developed the platform experience, focusing on area-based electricity reporting, community engagement, and accessible power status information.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
    ],
    image: "/sheylightdey.png",
    url: "",
    repoUrl: "https://github.com/AdetolaEsther/sheylightdey",
  },
  // {
  //   id: "velora",
  //   title: "Velora Expense Tracker",
  //   kind: "Personal Project",
  //   year: "2025",
  //   summary:
  //     "A personal finance dashboard for tracking expenses, managing budgets, and monitoring financial activity, with authentication workflows and Google Calendar reminders.",
  //   role:
  //     "Developed the expense tracking interface and integrated supporting authentication and calendar functionality.",
  //   stack: [
  //     "Next.js",
  //     "JavaScript",
  //     "HTML",
  //     "Figma",
  //     "Google API",
  //     "bcryptjs",
  //   ],
  //   image: "/velora expense tracker.png",
  //   url: "https://velora-expense-tracker.vercel.app/",
  //   repoUrl: "https://github.com/AdetolaEsther/Velora-Expense-Tracker",
  // },
  {
    id: "kanban",
    title: "Kanban Board",
    kind: "Productivity Tool",
    year: "2025",
    summary:
      "A Jira-inspired project management dashboard featuring drag-and-drop task organisation, dynamic state management, and responsive project workflows.",
    role:
      "Implemented interactive task management, drag-and-drop functionality, and responsive layouts.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React DnD",
    ],
    image: "/kabanan.jpg",
    url: "https://kanban-board-wheat-eta.vercel.app/",
    repoUrl: "https://github.com/AdetolaEsther/kanban-board",
  },
  {
    id: "digitfy",
    title: "Digitfy",
    kind: "Creative Tool",
    year: "2024",
    summary:
      "A browser-based image processing application that recreates retro digital camera effects through canvas rendering and client-side image manipulation.",
    role:
      "Built image processing interactions and canvas-based visual effects.",
    stack: [
      "Svelte",
      "JavaScript",
      "Canvas API",
    ],
    image: "/digitfy-image.png",
    url: "https://digitfy.vercel.app/",
    repoUrl: "https://github.com/AdetolaEsther/digitfy",
  },

  // {
  //   id: "nueve",
  //   title: "Nueve Residences",
  //   kind: "Clone / Study Piece",
  //   year: "2026",
  //   summary:
  //     "A frontend recreation of the Nueve Residences website, a vacation apartment rental platform in Greece, exploring animation, responsive layouts, and interactive visual styling.",
  //   role:
  //     "Recreated the visual experience, responsive layouts, and interactive animations.",
  //   stack: [
  //     "HTML",
  //     "Tailwind CSS",
  //     "TypeScript",
  //     "Next.js",
  //     "Framer Motion",
  //   ],
  //   image: "/Screenshot 2026-01-15 at 11.45.06.png",
  //   url: "https://nueve-animated-web-clone-c5x1.vercel.app",
  //   repoUrl: "https://github.com/AdetolaEsther/nueve-animated-web-clone",
  // },
];



export const experience: Experience[] = [
  {
    id: "renda-mid",
    period: "Feb 2026 — Present",
    company: "Renda (Scale | usescale.app)",
    role: "Mid-Level Frontend Engineer",
    summary:
      "Taking ownership of frontend engineering across the Scale platform, driving the redevelopment of existing applications and delivering new product features. Led the frontend implementation of a major platform redesign, rebuilding core interfaces and improving application structure, usability, and maintainability. Developed and deployed new features across business operations, financial workflows, client management, and internal tools. Worked closely with backend engineers and cross-functional teams to translate product requirements into scalable solutions, manage production releases, and maintain system reliability.",
  },
  {
    id: "renda-frontend",
    period: "Dec 2024 — Jan 2026",
    company: "Renda (Scale | usescale.app)",
    role: "Frontend Developer",
    summary:
      "Developed and maintained production applications across Admin, Business, Clients, Partners, and Fulfillment. Delivered new features and enhancements across CNG Requests, Repairs & Maintenance, Mpower, credit management, payment workflows, and internal operational tools. Implemented API integrations, reusable UI components, and application improvements while collaborating with backend engineers and product teams to ship reliable features.",
  },
  {
    id: "renda-intern",
    period: "Feb 2023 — Dec 2024",
    company: "Renda (Fulfillment | 360.renda.co)",
    role: "Frontend Developer Intern",
    summary:
      "Contributed to the development and maintenance of Renda's Fulfillment, Partners, Clients, and Admin applications. Supported the initial development of the company website and internal operational tools, improved client onboarding experiences, implemented UI enhancements, and assisted with payment integrations. Gained hands-on experience working with production codebases, REST APIs, Git, and collaborative development workflows.",
  },
];
