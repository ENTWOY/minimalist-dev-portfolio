import { Experience } from "@/data/experience";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  experience: Experience;
  isLast: boolean;
}

/** Single experience entry in the timeline layout. */
export default function ExperienceCard({ experience, isLast }: ExperienceCardProps) {
  const { role, company, companyUrl, location, startDate, endDate, description, achievements, tags } =
    experience;

  return (
    <div className="relative grid gap-8 md:grid-cols-[200px_1fr]">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[5px] top-6 hidden h-full w-px bg-border md:left-[199px] md:block" />
      )}

      {/* Date & location column */}
      <div className="hidden flex-col items-end gap-1 pr-8 pt-0.5 text-right md:flex">
        <span className="text-xs font-medium text-muted-foreground">
          {startDate} — {endDate}
        </span>
        <span className="text-xs text-muted-foreground/60">{location}</span>
      </div>

      {/* Content column */}
      <div className="relative pb-12">
        {/* Timeline dot */}
        <div className="absolute -left-[9px] top-1.5 hidden size-[10px] rounded-full border-2 border-foreground bg-background md:flex" />

        {/* Mobile: date above */}
        <div className="mb-2 md:hidden">
          <span className="text-xs text-muted-foreground">
            {startDate} — {endDate} · {location}
          </span>
        </div>

        {/* Role & company */}
        <div className="mb-3">
          <h3 className="font-medium text-foreground">{role}</h3>
          <div className="flex items-center gap-2">
            {companyUrl ? (
              <a
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground underline-offset-4 hover:underline"
              >
                {company}
              </a>
            ) : (
              <span className="text-sm text-muted-foreground">{company}</span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{description}</p>

        {/* Achievements */}
        <ul className="mb-4 space-y-2">
          {achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <CheckCircle2
                size={14}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0 text-foreground/40"
              />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded-sm border border-border px-2 py-0.5",
                "text-xs text-muted-foreground"
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
