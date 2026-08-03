"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

function hashFromHref(href: string) {
  const i = href.indexOf("#");
  return i >= 0 ? href.slice(i) : "";
}

const primaryLinks = navLinks.filter((l) => l.href !== "/#contact");

export function GlassNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sync = () => setActiveHash(window.location.hash || "");
    sync();
    window.addEventListener("hashchange", sync);

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const ids = navLinks
      .map((l) => hashFromHref(l.href).replace("#", ""))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-[max(1rem,env(safe-area-inset-top))]">
        <nav
          className={cn(
            "site-nav pointer-events-auto mx-auto flex w-full max-w-5xl items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5",
            scrolled && "site-nav-scrolled",
          )}
        >
          <MagneticLink
            href="/"
            className="display flex min-w-0 shrink-0 items-center gap-2.5 text-[0.95rem] font-semibold tracking-tight text-fg transition hover:text-accent"
          >
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-white/10 sm:h-9 sm:w-9">
              <Image
                src={profile.photo}
                alt=""
                fill
                sizes="36px"
                className="object-cover object-[center_18%]"
              />
            </span>
            <span className="truncate">{profile.shortName}</span>
          </MagneticLink>

          <div className="mx-auto hidden items-center gap-0.5 md:flex">
            {primaryLinks.map((link) => {
              const hash = hashFromHref(link.href);
              const active = pathname === "/" && activeHash === hash;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-1.5 text-[13px] transition",
                    active ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-accent/70"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle className="hover:bg-fg/5" />
            <Link
              href="/#contact"
              className="hidden min-h-9 items-center rounded-full bg-accent px-4 text-[13px] font-medium text-on-accent transition hover:brightness-110 md:inline-flex"
            >
              Contact
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full text-fg transition hover:bg-fg/5 md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/90 backdrop-blur-xl md:hidden"
          >
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="flex h-full flex-col px-6 pt-[max(5.25rem,calc(env(safe-area-inset-top)+4.25rem))] pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            >
              <div className="flex flex-1 flex-col justify-center gap-1">
                {navLinks.map((link, i) => {
                  const hash = hashFromHref(link.href);
                  const active = pathname === "/" && activeHash === hash;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * i }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "display block py-3 text-[1.75rem] font-semibold tracking-tight sm:text-3xl",
                          active ? "text-accent" : "text-fg",
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-line/70 pt-5 text-sm text-fg-muted">
                <div className="flex gap-4">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-fg"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-fg"
                  >
                    GitHub
                  </a>
                </div>
                <ThemeToggle className="hover:bg-fg/5" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
