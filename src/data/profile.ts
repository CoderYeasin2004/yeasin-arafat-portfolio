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
  /** Four short paragraphs for the About section, in reading order. */
  about: [
    "Hi, I'm Md Yeasin Arafat, a Full Stack Developer who enjoys turning ideas into complete, functional web applications. I love working on both sides of development — crafting intuitive, responsive user interfaces and building the backend systems that power them.",
    "I'm interested in solving real-world problems through technology. I value clean, maintainable code, thoughtful problem-solving, and creating applications that are both useful and enjoyable to use. I believe there's always something new to learn, and I continuously work on improving my skills as a developer.",
    "Currently, I'm pursuing a Diploma in Computer Technology at Greenland Polytechnic Institute. My goal is to grow as a professional Full Stack Developer and contribute to building meaningful digital products.",
    "Beyond coding, I enjoy watching movies and anime — a little time away from the editor keeps things interesting.",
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
