"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Icons } from "./Icons";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** Single project card with cover image, hover lift, and tech tag badges. */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { title, description, longDescription, tags, imageUrl, githubUrl, liveUrl } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      whileHover={{ y: -4 }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border bg-card",
        "transition-shadow duration-300 hover:shadow-xl dark:hover:shadow-black/60"
      )}
    >
      {/* Cover image */}
      <div className="relative h-44 w-full overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Overlay with links */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub`}
              className="flex size-10 items-center justify-center rounded-full bg-white/90 text-black transition-transform hover:scale-110"
            >
              <Icons.github className="size-5" />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live site`}
              className="flex size-10 items-center justify-center rounded-full bg-white/90 text-black transition-transform hover:scale-110"
            >
              <Icons.external className="size-5" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-medium leading-snug text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        <p className="text-xs leading-relaxed text-muted-foreground/60">{longDescription}</p>

        {/* Tech tags */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-border px-1.5 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
