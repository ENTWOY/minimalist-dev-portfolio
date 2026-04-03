import { profile } from "@/data/profile";
import SectionWrapper from "./SectionWrapper";

/** Short professional about/bio section. */
export default function About() {
  return (
    <SectionWrapper id="about" className="bg-muted/30">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          {/* Label */}
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              05 / About
            </p>
            <h2 className="font-serif text-3xl font-light text-foreground">
              Who I Am
            </h2>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            {profile.bio.split("\n\n").map((para, i) => (
              <p key={i} className="text-sm leading-loose text-muted-foreground">
                {para}
              </p>
            ))}

            {/* Decorative quote */}
            <blockquote className="border-l-2 border-border pl-4 text-sm italic leading-relaxed text-muted-foreground/60">
              &quot;Good code is like good prose — it should be clear, purposeful, and a joy to
              read.&quot;
            </blockquote>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
