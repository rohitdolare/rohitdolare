"use client";

import { motion } from "framer-motion";

/** Decorative geometric divider between sections. */
export function SectionDivider() {
  return (
    <div
      className="relative z-10 mx-auto flex w-full max-w-6xl items-center gap-3 px-5 md:px-10"
      aria-hidden
    >
      <div className="h-px flex-1 bg-line" />
      <motion.div
        className="relative flex h-4 w-4 items-center justify-center"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <span className="absolute h-4 w-4 rounded-full bg-accent/20 motion-safe:animate-ping" />
        <span className="absolute h-3 w-3 rotate-45 border border-accent/45" />
        <span className="relative h-1.5 w-1.5 rotate-45 bg-accent/80" />
      </motion.div>
      <div className="h-px flex-1 bg-line" />
    </div>
  );
}
