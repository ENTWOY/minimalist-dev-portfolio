import { Experience } from "@/data/experience";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  experience: Experience;
  isLast: boolean;
}

/** Single experience entry — clean left-bordered card layout. */
export default function ExperienceCard({ experience, isLast }: ExperienceCardProps) {
  const {
    role,
    company,
    companyUrl,
    location,
    startDate,
    endDate,
    description,
    achievements,
    tags,
  } = experience;

  return (
    <div className={cn("relative flex gap-8", !isLast && "pb-12")}>
      {/* Left timeline rail */}
      <div className="flex flex-col items-center">
        {/* Dot */}
        <div className="relative z-10 mt-1 size-3 rounded-full border-2 border-foreground bg-background ring-4 ring-background" />
        {/* Vertical line */}
        {!isLast && (
          <div className="mt-2 flex-1 w-px bg-border" />
        )}
      </div>

      {/* Card content */}
      <div className="flex-1 pb-2">
        {/* Date & location row */}
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
          {startDate} — {endDate}&nbsp;&nbsp;·&nbsp;&nbsp;{location}
        </p>

        {/* Role & company */}
        <div className="mb-1 flex flex-wrap items-baseline gap-x-2">
          <h3 className="text-base font-semibold text-foreground">{role}</h3>
          <span className="text-sm text-muted-foreground">@</span>
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              {company}
            </a>
          ) : (
            <span className="text-sm font-medium text-foreground">{company}</span>
          )}
        </div>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{description}</p>

        {/* Achievements — bordered card */}
        <div className="mb-4 rounded-lg border border-border bg-muted/40 px-4 py-3">
          <ul className="space-y-2">
            {achievements.map((a, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <span className="mt-[5px] size-1.5 shrink-0 rounded-full bg-foreground/30" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
