import { profile } from "@/data/profile";
import SectionWrapper from "./SectionWrapper";
import { Icons } from "./Icons";

const socials = [
  { icon: Icons.github, label: "GitHub", href: "https://github.com" },
  { icon: Icons.linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Icons.twitter, label: "Twitter / X", href: "https://twitter.com" },
];

/** Minimal contact section with email and social links. */
export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          {/* Label */}
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              06 / Contact
            </p>
            <h2 className="font-serif text-3xl font-light text-foreground">
              Get In Touch
            </h2>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-8">
            <p className="text-sm leading-loose text-muted-foreground">
              I&apos;m open to full-time opportunities, freelance projects, and
              interesting collaborations. Reach out — I respond to every
              message.
            </p>

            {/* Email CTA */}
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-foreground"
            >
              <Icons.email className="size-5 text-muted-foreground" />
              <span className="border-b border-border pb-0.5 text-sm transition-colors group-hover:border-foreground">
                {profile.email}
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-4" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 flex items-center justify-between border-t border-border pt-8">
          <span className="text-xs text-muted-foreground/60">
            Designed & built by {profile.name}
          </span>
          <span className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
