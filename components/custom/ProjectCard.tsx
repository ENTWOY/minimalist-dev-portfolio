"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Icons } from "./Icons";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** Single project card with hover lift and tag badges. */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { title, description, longDescription, tags, githubUrl, liveUrl } =
    project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1] as any,
      }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative flex flex-col gap-4 rounded-lg border border-border bg-card p-6",
        "transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-black/40"
      )}
    >
      {/* Links */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Project
        </span>
        <div className="flex items-center gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icons.github className="size-[18px]" />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live site`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icons.external className="size-[18px]" />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-medium leading-snug text-foreground">{title}</h3>

      {/* Description */}
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground/70">{longDescription}</p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm border border-border px-1.5 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
