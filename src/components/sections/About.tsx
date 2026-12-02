import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profile } from "@/data/profile";

/**
 * About section (`#about`).
 *
 * One comfortable reading column: the shared section heading, a prominent
 * statement line, then the supplied profile paragraphs with natural spacing.
 * Pure prose — no technology lists, cards or metrics here, since those live
 * in the Skills section. Uses only the supplied developer profile.
 */
export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="About" title="About Me" />

        {/* Statement + prose share one measure so the column aligns with the
            heading block above it and keeps a comfortable line length. */}
        <div className="mt-10 max-w-2xl">
          <Reveal>
            <p className="text-2xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-3xl">
              More than just writing code.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-5">
            {profile.about.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-lg leading-relaxed text-foreground/90 sm:text-xl"
                    : "text-base leading-relaxed text-foreground/85 sm:text-lg"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
