"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Sticky header with scroll-aware background and theme toggle. */
export default function Header() {
  const { scrollY } = useScroll();
  // Fade in a subtle backdrop as the user scrolls
  const borderOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const bgOpacity = useTransform(scrollY, [0, 60], [0, 0.85]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Dynamic blurred backdrop */}
      <motion.div
        className="absolute inset-0 backdrop-blur-md bg-background"
        style={{ opacity: bgOpacity }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-px bg-border"
        style={{ opacity: borderOpacity }}
      />

      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-4 md:px-12 lg:px-0">
        {/* Logo / name */}
        <Link
          href="/"
          className="font-serif text-sm font-medium tracking-wide text-foreground transition-opacity hover:opacity-70"
        >
          {profile.name}
        </Link>

        {/* Nav links — hidden on mobile */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
