"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { HudField } from "@/components/graphics/HudField";
import { HeroHud } from "@/components/graphics/HeroHud";

const spring = { type: "spring" as const, stiffness: 90, damping: 18 };
const nameParts = profile.name.split(" ");

export function ProfessionalHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-14 pt-24 safe-x sm:px-5 sm:pb-20 sm:pt-28 md:px-10 md:pb-24">
      <HudField className="z-0" />

      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-bg/20 via-bg/35 to-bg/90"
        aria-hidden
      />

      {/* Large HUD mark — full presence on mobile, anchored upper-center / right */}
      <HeroHud className="hero-hud pointer-events-none absolute top-[4%] left-1/2 z-[2] h-[min(92vw,22rem)] w-[min(92vw,22rem)] -translate-x-1/2 opacity-70 sm:top-[2%] sm:left-auto sm:right-[-4%] sm:h-[min(70vw,32rem)] sm:w-[min(70vw,32rem)] sm:translate-x-0 sm:opacity-75 md:right-0 md:h-[min(58vw,40rem)] md:w-[min(58vw,40rem)] lg:right-[2%] lg:h-[42rem] lg:w-[42rem]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.02 }}
          className="mb-5 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-bg/40 px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-[11px] font-medium tracking-wide text-fg-muted">
              Open to opportunities
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.05 }}
          className="section-label mb-3 sm:mb-5"
        >
          {profile.role}
        </motion.p>

        <h1 className="display max-w-4xl text-[2.5rem] font-bold leading-[0.95] text-fg sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="flex flex-wrap gap-x-[0.28em]">
            {nameParts.map((part, i) => (
              <motion.span
                key={part}
                initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ ...spring, delay: 0.12 + i * 0.1 }}
                className="inline-block"
              >
                {part}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.3 }}
          className="mt-4 font-mono text-[10px] tracking-[0.16em] text-accent/80 uppercase sm:mt-5 sm:text-[11px] sm:tracking-[0.18em]"
        >
          {profile.location.split(",")[0]}
          <span className="mx-2 text-fg-muted/50">·</span>
          React · RN · Node
          <span className="mx-2 text-fg-muted/50">·</span>
          Chess + Lens
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.34 }}
          className="mt-4 max-w-xl text-base text-fg-muted text-balance sm:mt-5 sm:text-lg md:text-xl"
        >
          {profile.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.42 }}
          className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
        >
          <MagneticLink
            href="#contact"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition hover:brightness-110 sm:w-auto sm:min-h-11"
          >
            Contact
          </MagneticLink>
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-5 py-2.5 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto sm:min-h-11"
          >
            Resume
            <Download size={14} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-5 py-2.5 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto sm:min-h-11"
          >
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border px-5 py-2.5 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:w-auto sm:min-h-11"
          >
            GitHub
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
