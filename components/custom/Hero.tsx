"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { Icons } from "./Icons";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

/** Full-height hero section with avatar, name, role, tagline, and social links. */
export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-start justify-center px-6 md:px-12 lg:px-0">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          {/* Avatar */}
          <motion.div variants={item}>
            <div className="relative size-20 overflow-hidden rounded-full border-2 border-border shadow-sm">
              <Image
                src={profile.avatarUrl}
                alt={profile.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={item}
            className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
          >
            {profile.location} — Available for opportunities
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="font-serif text-5xl font-light leading-tight tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {profile.name}
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={item}
            className="text-xl font-light text-muted-foreground sm:text-2xl"
          >
            {profile.role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="max-w-xl text-sm leading-relaxed text-muted-foreground"
          >
            {profile.tagline}
          </motion.p>

          {/* Social + CTA */}
          <motion.div variants={item} className="flex items-center gap-6 pt-2">
            <Link
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icons.github className="size-5" />
            </Link>
            <Link
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icons.linkedin className="size-5" />
            </Link>
            <Link
              href={profile.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icons.twitter className="size-5" />
            </Link>

            <span className="h-4 w-px bg-border" />

            <Link
              href="#experience"
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              View My Work
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} strokeWidth={1.5} className="text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
