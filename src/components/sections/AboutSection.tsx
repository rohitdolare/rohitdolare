import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { NodeMesh } from "@/components/graphics/NodeMesh";
import { WarmGlow } from "@/components/graphics/WarmGlow";
import { profile } from "@/content/profile";

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden">
      <WarmGlow />
      <div className="section-shell relative z-10">
        <Reveal>
          <p className="section-label">About</p>
          <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
            Product-minded engineer shipping web and mobile.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[auto_1fr] md:items-start md:gap-10 lg:gap-14">
          <Reveal delay={0.05}>
            <div className="relative mx-auto h-24 w-24 sm:h-28 sm:w-28 md:mx-0">
              <span
                className="pointer-events-none absolute -inset-2 rounded-[1.15rem] bg-accent/15 blur-md"
                aria-hidden
              />
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-accent/30 shadow-[0_0_0_1px_rgba(196,165,116,0.15)]">
                <Image
                  src={profile.photo}
                  alt={`${profile.name} — profile photo`}
                  fill
                  sizes="112px"
                  className="object-cover object-[center_18%]"
                  priority
                />
              </div>
            </div>
          </Reveal>

          <div className="min-w-0">
            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-fg-muted text-balance sm:text-lg">
                {profile.about}
              </p>
              <p className="mt-4 text-sm text-fg-muted">
                Based in {profile.location} · From {profile.hometown}
              </p>
            </Reveal>

            <Reveal delay={0.14} className="relative mt-8">
              <NodeMesh className="pointer-events-none absolute -top-6 -right-4 hidden h-36 w-full max-w-[18rem] opacity-50 sm:block md:opacity-70" />
              <p className="relative mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-fg-muted">
                Core stack
              </p>
              <ul className="relative flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-bg/30 px-3 py-1.5 text-sm text-fg backdrop-blur-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
