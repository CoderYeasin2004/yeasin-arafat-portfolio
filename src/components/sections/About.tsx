import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profile } from "@/data/profile";

/**
 * Compact stack summary shown in the right-hand column.
 *
 * Every entry mirrors the real tools recorded in `skills.ts` — a scannable
 * overview of what this developer works with, deliberately kept shorter than
 * the full Skills section so the two never repeat each other.
 */
const focusGroups: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript"] },
  { label: "Backend", items: ["Node.js", "Express.js"] },
  { label: "Database", items: ["MongoDB"] },
  { label: "Authentication", items: ["Better Auth"] },
  { label: "UI Tools", items: ["shadcn/ui", "HeroUI", "DaisyUI"] },
];

/**
 * About section (`#about`).
 *
 * Two short profile paragraphs on the left; a single quiet card of labelled
 * rows on the right instead of a grid of decorative tiles. Uses only the
 * supplied developer profile — no invented experience, education or metrics.
 */
export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          description="A short introduction to how I work, what I build and what I care about as a developer."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Written introduction */}
          <Reveal className="space-y-5">
            <p className="max-w-xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {profile.about[0]}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {profile.about[1]}
            </p>
          </Reveal>

          {/* Developer focus — labelled rows separated by hairlines, no icons
              or nested boxes, so the section stays one calm surface. */}
          <Reveal delay={0.12}>
            <dl className="surface-card divide-y divide-border/70 rounded-2xl px-6 sm:px-7">
              {focusGroups.map((group) => (
                <div
                  key={group.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <dt className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase sm:w-36 sm:shrink-0">
                    {group.label}
                  </dt>
                  <dd className="text-sm text-foreground/85 sm:text-[15px]">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
