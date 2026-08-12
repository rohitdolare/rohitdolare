import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { NodeMesh } from "@/components/graphics/NodeMesh";
import { profile } from "@/content/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-4 py-20 safe-x sm:px-5 sm:py-28 md:px-10 md:py-36"
    >
      <div className="soft-aurora-blobs" aria-hidden>
        <span />
        <span />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgb(var(--accent-rgb) / 0.1), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 20%, rgb(var(--accent-warm-rgb) / 0.07), transparent 50%)",
        }}
      />
      <NodeMesh
        variant="contact"
        className="pointer-events-none absolute -right-8 bottom-8 z-[1] hidden h-56 w-80 opacity-35 md:block lg:opacity-55"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="section-label">Contact</p>
          <h2 className="display mt-4 max-w-4xl text-[2.25rem] font-semibold leading-[0.98] text-fg sm:text-5xl md:text-6xl lg:text-7xl">
            Let’s build something solid.
          </h2>
          <p className="mt-5 max-w-xl text-base text-fg-muted sm:mt-6 sm:text-lg md:text-xl">
            {profile.contactInvite}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-fg-muted">
            <MapPin size={14} className="text-accent" aria-hidden />
            Based in {profile.location} · Open to remote conversations
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent shadow-[var(--cta-glow)] transition hover:brightness-110 sm:w-auto"
            >
              <Mail size={16} />
              <span className="truncate">{profile.email}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border bg-bg/30 px-6 py-3 text-sm text-fg backdrop-blur-sm transition hover:border-accent/40 hover:text-accent sm:w-auto"
            >
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-glass-border bg-bg/30 px-6 py-3 text-sm text-fg backdrop-blur-sm transition hover:border-accent/40 hover:text-accent sm:w-auto"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
