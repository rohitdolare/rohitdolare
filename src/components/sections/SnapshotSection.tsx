import Link from "next/link";
import { ArrowUpRight, Camera, MapPin, Sparkles } from "lucide-react";
import { DotField } from "@/components/graphics/DotField";
import { Reveal } from "@/components/motion/Reveal";
import { photos } from "@/content/photos";
import { profile } from "@/content/profile";
import type { ChessPulseData } from "@/lib/chess";
import { cn } from "@/lib/utils";

function BentoCell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-bg/35 p-5 backdrop-blur-sm transition duration-300 hover:border-accent/35",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SnapshotSection({ chess }: { chess: ChessPulseData }) {
  const rating = chess.primary?.last;
  const stackPreview = profile.skills.slice(0, 6);

  return (
    <section id="snapshot" className="relative scroll-mt-24 overflow-hidden pt-2 md:pt-4">
      <DotField />
      <div className="section-shell relative z-10">
      <Reveal>
        <p className="section-label">At a glance</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          A quick read on how I work.
        </h2>
      </Reveal>

      <div className="mt-8 grid auto-rows-fr gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4">
        <Reveal delay={0.04} className="lg:col-span-2">
          <BentoCell className="h-full min-h-[9.5rem]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              Focus
            </p>
            <p className="display mt-3 text-xl font-semibold text-fg sm:text-2xl">
              {profile.role}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-fg-muted">
              <MapPin size={14} className="text-accent/80" aria-hidden />
              {profile.location}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-dim px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-[11px] font-medium tracking-wide text-fg">
                Open to opportunities
              </span>
            </div>
          </BentoCell>
        </Reveal>

        <Reveal delay={0.08}>
          <BentoCell className="h-full min-h-[9.5rem]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              Stack
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {stackPreview.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line px-2.5 py-1 text-[11px] text-fg"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </BentoCell>
        </Reveal>

        <Reveal delay={0.12}>
          <BentoCell className="h-full min-h-[9.5rem]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              Chess
            </p>
            <p className="display mt-3 text-3xl font-semibold tabular-nums text-fg">
              {typeof rating === "number" ? rating : "—"}
            </p>
            <p className="mt-1 text-sm text-fg-muted">
              {chess.primary?.label ?? "Rating"} ·{" "}
              <a
                href={chess.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-fg transition hover:text-accent"
              >
                {chess.username}
                <ArrowUpRight size={12} />
              </a>
            </p>
            {chess.online && (
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-accent">
                <Sparkles size={12} aria-hidden />
                Online now
              </p>
            )}
          </BentoCell>
        </Reveal>

        <Reveal delay={0.16} className="sm:col-span-2 lg:col-span-2">
          <BentoCell className="h-full min-h-[9.5rem]">
            <div className="flex h-full flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Through the lens
                </p>
                <p className="display mt-3 text-xl font-semibold text-fg sm:text-2xl">
                  {photos.length} selected frames
                </p>
                <p className="mt-2 max-w-sm text-sm text-fg-muted">
                  Landscape, street, and macro from {profile.instagramHandle}.
                </p>
              </div>
              <Link
                href="#hobbies"
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-glass-border px-4 py-2 text-sm text-fg transition hover:border-accent/40 hover:text-accent sm:self-auto"
              >
                <Camera size={14} aria-hidden />
                View gallery
              </Link>
            </div>
          </BentoCell>
        </Reveal>

        <Reveal delay={0.2} className="sm:col-span-2 lg:col-span-2">
          <BentoCell className="h-full min-h-[9.5rem] bg-gradient-to-br from-accent-dim/80 via-bg/40 to-bg/20">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              Currently
            </p>
            <p className="display mt-3 max-w-md text-xl font-semibold leading-snug text-fg sm:text-2xl">
              Shipping React & React Native product surfaces with solid Node backends.
            </p>
            <Link
              href="#contact"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-fg transition hover:text-accent"
            >
              Start a conversation
              <ArrowUpRight size={14} />
            </Link>
          </BentoCell>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
