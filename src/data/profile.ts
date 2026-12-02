/**
 * Personal content for Md Yeasin Arafat.
 *
 * Everything the UI displays about the developer lives here so content can be
 * edited without touching components. Only information provided in the
 * project brief is included — no invented experience, awards or contacts.
 */
import { siteConfig } from "@/config/site";

export const profile = {
  name: "Md Yeasin Arafat",
  /** Brand shown in the navbar/footer. */
  brand: siteConfig.name,
  role: "Full Stack Developer",
  level: "Intermediate",
  greeting: "Hello, I'm",
  description:
    "I am a Full Stack Developer passionate about building modern, scalable, and user-friendly web applications using modern technologies.",
  /** Work-availability note shown in the contact section. */
  availability: {
    note: "Open to freelance, contract and full-time work",
  },
  /** Two short paragraphs for the About section. */
  about: [
    "Hi, I'm Md Yeasin Arafat, a Full Stack Developer who enjoys building modern web applications. On the frontend I work with React, Next.js and TypeScript, shaping component-driven interfaces that feel fast and natural to use.",
    "On the backend I use Node.js, Express.js and MongoDB to design reliable APIs and data flows. I care about clean code and maintainable architecture, and I'm always learning modern technologies to keep up with a fast-moving ecosystem.",
  ],
  /**
   * Contact email used by the contact form's mailto fallback.
   * TODO: add a real address (e.g. "you@example.com") to enable it.
   * Left empty on purpose — no email address was supplied with the brief.
   */
  email: "",
  links: {
    github: "https://github.com/CoderYeasin2004",
    linkedin: "https://www.linkedin.com/in/arafat-yeasin",
  },
} as const;

export type Profile = typeof profile;
