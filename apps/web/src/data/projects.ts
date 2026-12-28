export interface ProjectShot {
  src: string
  label: string
}

export interface Project {
  id: string
  title: string
  category: string
  description: string
  stack: string[]
  url: string
  shots: ProjectShot[]
  highlights?: string[]
}

// Mirrors the case studies on rapidoteam.com/portfolio.
export const featuredProject: Project = {
  id: "multi-messenger-inbox",
  title: "One private inbox for six messaging apps",
  category: "Customer messaging",
  description:
    "A business was answering customers across Bale, Telegram, WhatsApp, Eitaa, Rubika and a website chat. We built one private, Persian, right-to-left dashboard that collects every conversation and lets a single administrator reply from it. The client's name is withheld, and the screenshots use invented sample data.",
  stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Python", "Docker"],
  url: "https://rapidoteam.com/portfolio/multi-messenger-inbox",
  highlights: [
    "A direct connector per messenger, all writing to one shared model",
    "No duplicate messages, and connection gaps are shown instead of hidden",
    "Private network, passkey sign-in and encrypted message content",
  ],
  shots: [
    { src: "/projects/multi-messenger-inbox/reply.webp", label: "Reply" },
    { src: "/projects/multi-messenger-inbox/inbox.webp", label: "Inbox" },
    { src: "/projects/multi-messenger-inbox/unanswered.webp", label: "Unanswered queue" },
    { src: "/projects/multi-messenger-inbox/reports.webp", label: "Reports" },
  ],
}

export const projects: Project[] = [
  {
    id: "proogress",
    title: "Proogress",
    category: "Accountability app",
    description:
      "A Persian-first accountability app: make a promise, set a deadline and put a small penalty on it. Miss it and the penalty is recorded, with part of it going to charity. We designed and built the whole product: web app, API, Telegram bot and payments.",
    stack: ["React", "NestJS", "PostgreSQL", "Drizzle ORM", "grammY", "Docker"],
    url: "https://rapidoteam.com/portfolio/proogress",
    shots: [{ src: "/projects/proogress/home.webp", label: "Landing page" }],
  },
  {
    id: "cloud-agnostic-scheduler",
    title: "Cloud-agnostic job scheduler",
    category: "Backend infrastructure",
    description:
      "A B2B startup's scheduled jobs were tied to GCP just as it moved to AWS. We replaced them with a self-hosted BullMQ scheduler that runs on any cloud, with idempotent jobs, retries with backoff, a dead-letter queue and failure alerts.",
    stack: ["BullMQ", "Redis", "Node.js", "AWS"],
    url: "https://rapidoteam.com/portfolio/cloud-agnostic-scheduler",
    shots: [{ src: "/projects/cloud-agnostic-scheduler/cover.webp", label: "Cover" }],
  },
]
