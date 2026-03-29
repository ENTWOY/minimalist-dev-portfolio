import { projects } from "@/data/projects";
import SectionWrapper from "./SectionWrapper";
import ProjectCard from "./ProjectCard";

/** Projects section with a responsive card grid. */
export default function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-muted/30">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-12">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            03 / Projects
          </p>
          <h2 className="font-serif text-3xl font-light text-foreground">
            Selected Work
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
