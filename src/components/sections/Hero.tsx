import { ArrowRight, GitBranch, Mail } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { TypingName } from "@/components/shared/TypingName";
import { profile } from "@/data/profile";

/**
 * Buffer shown inside the editor window.
 *
 * Every value comes from the real profile — name, role and the actual stack
 * and tooling from the skills data — so the visual reads as a genuine
 * workspace instead of placeholder code. Held as static JSX at module scope:
 * the window is decorative (`aria-hidden`) and never re-renders.
 */
const CODE_LINES: ReactNode[] = [
  <>
    <span className="text-accent-text">const</span>{" "}
    <span className="text-sky-700 dark:text-sky-300">developer</span>{" "}
    <span className="text-muted-foreground">=</span>{" "}
    <span className="text-muted-foreground">{"{"}</span>
  </>,
  <>
    {"  "}
    <span className="text-foreground/80">name</span>
    <span className="text-muted-foreground">:</span>{" "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;{profile.name}&quot;
    </span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    {"  "}
    <span className="text-foreground/80">role</span>
    <span className="text-muted-foreground">:</span>{" "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;{profile.role}&quot;
    </span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    {"  "}
    <span className="text-foreground/80">stack</span>
    <span className="text-muted-foreground">:</span>{" "}
    <span className="text-muted-foreground">[</span>
  </>,
  <>
    {"    "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;Next.js&quot;
    </span>
    <span className="text-muted-foreground">,</span>{" "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;TypeScript&quot;
    </span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    {"    "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;Node.js&quot;
    </span>
    <span className="text-muted-foreground">,</span>{" "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;MongoDB&quot;
    </span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    {"  "}
    <span className="text-muted-foreground">]</span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    {"  "}
    <span className="text-foreground/80">auth</span>
    <span className="text-muted-foreground">:</span>{" "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;Better Auth&quot;
    </span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    {"  "}
    <span className="text-foreground/80">ui</span>
    <span className="text-muted-foreground">:</span>{" "}
    <span className="text-muted-foreground">[</span>
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;shadcn/ui&quot;
    </span>
    <span className="text-muted-foreground">,</span>{" "}
    <span className="text-emerald-700 dark:text-emerald-300">
      &quot;HeroUI&quot;
    </span>
    <span className="text-muted-foreground">]</span>
    <span className="text-muted-foreground">,</span>
  </>,
  <>
    <span className="text-muted-foreground">{"}"}</span>
  </>,
  null,
  <>
    <span className="text-accent-text">export default</span>{" "}
    <span className="text-sky-700 dark:text-sky-300">developer</span>
    <span className="text-muted-foreground">;</span>
    {/* Caret left blinking at the end of the buffer. */}
    <span className="typing-caret bg-accent-text" />
  </>,
];

/**
 * Decorative code-window visual.
 *
 * A restrained editor mock — tab strip, gutter, buffer and status bar —
 * built from the developer's own profile. It duplicates information that is
 * already present in the heading, so it stays hidden from assistive
 * technology and purely serves as the hero's developer artwork (no fake
 * screenshots or photos are used).
 */
function DeveloperVisual() {
  return (
    <div aria-hidden className="relative">
      {/* Ambient light behind the window */}
      <div className="orb -top-16 -right-10 size-64 bg-sky-500/35" />
      <div className="orb -bottom-12 -left-12 size-56 bg-cyan-500/30" />

      <Reveal delay={0.35} offset={32}>
        <div className="surface-card overflow-hidden rounded-2xl">
          {/* Tab strip — the open file, with no decorative window chrome */}
          <div className="border-b border-border bg-muted/40 px-4 py-2">
            <span className="font-mono text-[11px] tracking-wide text-foreground/75">
              developer.ts
            </span>
          </div>

          {/* Buffer — line numbers sit in a fixed gutter so the snippet reads
              like a real file rather than a styled block of text. */}
          <div className="overflow-x-auto px-3 py-4 font-mono text-xs leading-[1.9] sm:px-4 sm:text-[13px]">
            {CODE_LINES.map((line, index) => (
              <div key={index} className="flex gap-3 sm:gap-4">
                <span className="w-5 shrink-0 select-none text-right text-muted-foreground/40">
                  {index + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </div>

          {/* Status bar — the column number points at the caret above. */}
          <div className="flex items-center justify-between gap-3 bg-muted px-4 py-2 font-mono text-[10px] text-muted-foreground sm:text-[11px]">
            <span className="flex items-center gap-1.5">
              <GitBranch aria-hidden className="size-3" />
              main
            </span>
            <span className="flex items-center gap-3 whitespace-nowrap">
              <span>Ln {CODE_LINES.length}, Col 26</span>
              <span>TypeScript</span>
            </span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/**
 * Homepage hero (`#home`).
 *
 * Owns the page's only `<h1>` and combines the entrance animation, call-to-
 * action buttons, social profiles and the abstract developer visual.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-24 pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-44"
    >
      {/* Ambient light — the shared grid backdrop now lives in
          <GridBackground /> so it runs behind every section. */}
      <div className="orb -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-cyan-500/25" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.3em] text-sky-700 uppercase dark:text-sky-300/80 sm:text-sm">
              {profile.greeting}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              aria-label={profile.name}
              className="text-gradient-animated mt-4 text-5xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
            >
              <TypingName name={profile.name} />
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-4 text-xl font-medium text-foreground/90 sm:text-2xl">
              <span className="text-gradient font-semibold">{profile.role}</span>
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              {profile.description}
            </p>
          </Reveal>

          {/* Actions */}
          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                asChild
                className="bg-cta h-11 rounded-xl px-6 text-sm font-semibold [--glow-cta:none] transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link href="/#projects">
                  Explore My Projects
                  <ArrowRight aria-hidden className="ml-2 size-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-11 rounded-xl border border-border bg-card px-6 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10"
              >
                <Link href="/#contact">
                  <Mail aria-hidden className="mr-2 size-4" />
                  Contact Me
                </Link>
              </Button>
            </div>
          </Reveal>

          {/* Profiles */}
          <Reveal delay={0.4}>
            <div className="mt-10">
              <SocialLinks />
            </div>
          </Reveal>
        </div>

        {/* Abstract developer visual */}
        <DeveloperVisual />
      </div>
    </section>
  );
}
