import { cvProfile, cvUrl } from "@/data/cvData"

export const site = {
  name: "Farid Ghaderi",
  role: "Full-Stack Engineer",
  email: "faridghaderi2001@gmail.com",
  resumeUrl: cvUrl,
  avatar: cvProfile.image,
  location: "London, UK",
  availability: "Open to freelance projects & remote roles",
  responseTime: "Usually replies within a day",
}

export const aboutParagraphs = [
  "I'm a software engineer who leans backend but enjoys owning the whole product. I started in 2022 by laying the foundations of a NestJS backend for a healthcare startup, then spent three years at IDmelon Technologies building the systems behind an enterprise passwordless-authentication platform: billing, role management, queueing and scheduling, and dozens of APIs used by the web, mobile and desktop teams.",
  "Today I'm a full-stack engineer at Neshane, another passwordless-authentication company, and I run Rapido Team, a small engineering studio I founded in 2024 that designs, builds and ships web products for clients.",
  "I care about software that keeps working after launch: readable code, honest estimates and clear async communication. Outside of work I read a lot, and I speak English, Persian, Kurdish and Spanish.",
]

export interface StackGroup {
  title: string
  items: string[]
}

export const stackGroups: StackGroup[] = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Bash"] },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Hono",
      "Prisma",
      "BullMQ",
      "REST & OpenAPI",
      "Socket.io",
    ],
  },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
  { title: "Data", items: ["PostgreSQL", "MongoDB", "Redis"] },
  {
    title: "Auth & security",
    items: ["FIDO2 / WebAuthn", "OIDC", "SAML", "OAuth 2.0", "LDAP", "MFA / OTP", "RBAC"],
  },
  {
    title: "Infra & ops",
    items: ["Docker", "Linux", "Caddy", "APISIX", "AWS", "GCP"],
  },
]
