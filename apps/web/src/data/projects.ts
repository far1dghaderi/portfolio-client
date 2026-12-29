export interface Project {
  id: string
  title: string
  tagline: string
  url: string
  image: string
}

// Mirrors the case studies on rapidoteam.com/portfolio.
export const projects: Project[] = [
  {
    id: "multi-messenger-inbox",
    title: "Multi-messenger inbox",
    tagline: "Six messaging apps, one private inbox",
    url: "https://rapidoteam.com/portfolio/multi-messenger-inbox",
    image: "/projects/multi-messenger-inbox/reply.webp",
  },
  {
    id: "proogress",
    title: "Proogress",
    tagline: "Keep your promise, or pay a small penalty",
    url: "https://rapidoteam.com/portfolio/proogress",
    image: "/projects/proogress/home.webp",
  },
  {
    id: "cloud-agnostic-scheduler",
    title: "Cloud-agnostic scheduler",
    tagline: "Scheduled jobs that run on any cloud",
    url: "https://rapidoteam.com/portfolio/cloud-agnostic-scheduler",
    image: "/projects/cloud-agnostic-scheduler/cover.webp",
  },
]

export const inboxShots = [
  { src: "/projects/multi-messenger-inbox/reply.webp", label: "Reply" },
  { src: "/projects/multi-messenger-inbox/inbox.webp", label: "Inbox" },
  { src: "/projects/multi-messenger-inbox/unanswered.webp", label: "Unanswered queue" },
  { src: "/projects/multi-messenger-inbox/reports.webp", label: "Reports" },
]
