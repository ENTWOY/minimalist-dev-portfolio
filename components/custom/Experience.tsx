import { experience } from "@/data/experience";
import SectionWrapper from "./SectionWrapper";
import ExperienceCard from "./ExperienceCard";

/** Experience section with a vertical timeline layout. */
export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-16 grid md:grid-cols-[200px_1fr]">
          <div className="hidden md:block" />
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              02 / Experience
            </p>
            <h2 className="font-serif text-3xl font-light text-foreground">
              Work History
            </h2>
          </div>
        </div>

        {/* Timeline entries */}
        <div className="relative">
          {experience.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              isLast={index === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
