import Image from "next/image";
import { ArrowUpRight, Aperture, Swords } from "lucide-react";
import { CheckerMist } from "@/components/graphics/CheckerMist";
import { FilmGrain } from "@/components/graphics/FilmGrain";
import { Reveal } from "@/components/motion/Reveal";
import { ChessPulse } from "@/components/chess/ChessPulse";
import { InteractiveChessBoard } from "@/components/chess/InteractiveChessBoard";
import { photoIntro, photos } from "@/content/photos";
import { profile } from "@/content/profile";
import type { ChessPulseData } from "@/lib/chess";

export function HobbiesSection({ chess }: { chess: ChessPulseData }) {
  const [hero, ...rest] = photos;

  return (
    <section id="hobbies" className="relative scroll-mt-24 overflow-hidden">
      <div className="section-shell relative z-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label">Hobbies</p>
              <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
                Chess & photography.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-fg-muted sm:text-right">
              Strategy on the board. Atmosphere through the lens.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-12 lg:gap-5">
          {/* Chess — primary panel */}
          <Reveal delay={0.06} className="relative min-w-0 lg:col-span-5">
            <div className="hobby-panel relative h-full overflow-hidden rounded-2xl border border-line p-5 sm:p-6">
              <CheckerMist />
              <div className="relative z-[1] flex h-full flex-col">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                      <Swords size={12} aria-hidden />
                      Module // Chess
                    </p>
                    <h3 className="display mt-2 text-xl font-semibold text-fg sm:text-2xl">
                      Play a move
                    </h3>
                  </div>
                  <span className="rounded border border-accent/25 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-accent/70 uppercase">
                    Live
                  </span>
                </div>

                <div className="mx-auto w-full min-w-0 max-w-[17.5rem] flex-1 sm:mx-0 sm:max-w-sm">
                  <InteractiveChessBoard />
                </div>

                <div className="mt-5 min-w-0 sm:mt-6">
                  <ChessPulse data={chess} compact />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Photography — editorial collage */}
          <Reveal delay={0.12} className="relative min-w-0 lg:col-span-7">
            <div className="hobby-panel relative h-full overflow-hidden rounded-2xl border border-line p-5 sm:p-6">
              <FilmGrain />
              <div className="relative z-[1] flex h-full flex-col">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                      <Aperture size={12} aria-hidden />
                      Module // {photoIntro.headline}
                    </p>
                    <h3 className="display mt-2 text-xl font-semibold text-fg sm:text-2xl">
                      Through the lens
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-fg-muted">
                      {photoIntro.body}
                    </p>
                  </div>
                  <a
                    href={profile.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-glass-border px-3 py-2 text-xs text-fg transition hover:border-accent/40 hover:text-accent"
                  >
                    {profile.instagramHandle}
                    <ArrowUpRight size={12} />
                  </a>
                </div>

                {/* Mobile strip */}
                <div
                  data-lenis-prevent
                  className="photo-scroll flex gap-3 overflow-x-auto overscroll-x-contain pb-1 sm:hidden"
                >
                  {photos.map((photo) => (
                    <figure
                      key={photo.src}
                      className="relative aspect-[4/5] w-[min(62vw,15rem)] shrink-0 overflow-hidden rounded-lg border border-line"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="62vw"
                        className="object-cover"
                      />
                      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/85 via-bg/35 to-transparent p-3 pt-8 text-xs text-fg">
                        <span className="font-medium">{photo.caption}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>

                {/* Desktop editorial collage */}
                <div className="hidden min-h-0 flex-1 flex-col gap-3 sm:flex">
                  <div className="grid flex-1 grid-cols-12 gap-3">
                    {hero && (
                      <figure className="group relative col-span-8 min-h-[14rem] overflow-hidden rounded-xl border border-line lg:min-h-[17rem]">
                        <Image
                          src={hero.src}
                          alt={hero.alt}
                          fill
                          sizes="(max-width: 1024px) 60vw, 35vw"
                          className="object-cover transition duration-700 group-hover:scale-[1.03]"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 via-bg/40 to-transparent p-4 pt-12">
                          <span className="display text-lg font-semibold text-fg">
                            {hero.caption}
                          </span>
                          {hero.location && (
                            <span className="mt-1 block text-[11px] text-fg-muted">
                              {hero.location}
                            </span>
                          )}
                        </figcaption>
                      </figure>
                    )}
                    <div className="col-span-4 flex flex-col gap-3">
                      {rest.slice(0, 2).map((photo) => (
                        <figure
                          key={photo.src}
                          className="group relative min-h-0 flex-1 overflow-hidden rounded-xl border border-line"
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="20vw"
                            className="object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/85 to-transparent p-2 pt-6 text-[10px] text-fg">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {rest.slice(2, 5).map((photo) => (
                      <figure
                        key={photo.src}
                        className="group relative aspect-[5/4] overflow-hidden rounded-xl border border-line"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="18vw"
                          className="object-cover transition duration-500 group-hover:scale-[1.04]"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/85 to-transparent p-2 pt-6 text-[10px] text-fg">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
