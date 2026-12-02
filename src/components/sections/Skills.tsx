import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skillCategories } from "@/data/skills";

/**
 * Skills section (`#skills`).
 *
 * Five skill groups rendered as hairline-topped columns — an uppercase
 * category label above compact technology tags — instead of dashboard-style
 * cards with icons, counts and descriptions. Skill names come straight from
 * `data/skills.ts`; no proficiency values or invented technologies shown.
 */
export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-28">
      {/* Soft section backdrop */}
      <div
        aria-hidden
        className="orb -left-32 top-1/3 h-72 w-72 bg-sky-500/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="My Technical Skills"
          description="The technologies I use to design, build and ship modern web applications."
        />

        {/* Each group sits under its own hairline rule and keeps only the
            height its tags need, so the grid stays balanced without cards. */}
        <div className="mt-14 grid items-start gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.07}>
              <div className="border-t border-border/70 pt-5">
                <h3 className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  {category.title}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-lg bg-muted px-3 py-1 text-sm text-foreground/85"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
