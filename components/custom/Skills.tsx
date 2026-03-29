import { skillCategories } from "@/data/skills";
import SectionWrapper from "./SectionWrapper";
import { cn } from "@/lib/utils";

/** Skills section with categorised pill badges. */
export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-12">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            04 / Skills
          </p>
          <h2 className="font-serif text-3xl font-light text-foreground">
            Capabilities
          </h2>
        </div>

        {/* Categories grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div key={category.id} className="flex flex-col gap-4">
              <h3 className="text-xs font-medium uppercase tracking-widest text-foreground">
                {category.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={cn(
                      "rounded-sm border border-border px-2.5 py-1 text-xs",
                      "text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
                    )}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
