"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "rd-welcome-v2";

/** iOS-style multilingual hello sequence */
const GREETINGS = [
  "Hello",
  "नमस्ते",
  "こんにちは",
  "Bonjour",
  "Hola",
  "Ciao",
  "你好",
  "مرحبا",
  "Hallo",
  "Olá",
  "Привет",
  "สวัสดี",
  "안녕하세요",
  "Hej",
  "Γεια σου",
  "Hello",
];

/** How long each greeting stays on screen (ms) */
const HOLD_MS = [
  1800, // Hello
  1500, // नमस्ते
  1500, // こんにちは
  1400, // Bonjour
  1300, // Hola
  1200, // Ciao
  1200, // 你好
  1200, // مرحبا
  1100, // Hallo
  1100, // Olá
  1100, // Привет
  1100, // สวัสดี
  1100, // 안녕하세요
  1100, // Hej
  1300, // Γεια σου
  2000, // Hello (final beat)
];

export function WelcomeIntro() {
  const [phase, setPhase] = useState<"check" | "play" | "done">("check");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setPhase("done");
        return;
      }
    } catch {
      /* private mode */
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      setPhase("done");
      return;
    }

    setPhase("play");
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    document.documentElement.classList.add("welcome-lock");
    return () => {
      document.documentElement.classList.remove("welcome-lock");
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "play") return;

    let cancelled = false;
    let timer = 0;
    let i = 0;

    const tick = () => {
      if (cancelled) return;
      if (i >= GREETINGS.length - 1) {
        // Brief pause on final Hello before revealing the site
        timer = window.setTimeout(() => {
          if (cancelled) return;
          try {
            sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            /* ignore */
          }
          setPhase("done");
        }, 700);
        return;
      }
      i += 1;
      setIndex(i);
      timer = window.setTimeout(tick, HOLD_MS[i] ?? 1200);
    };

    // Initial beat before cycling starts
    timer = window.setTimeout(tick, HOLD_MS[0] ?? 1800);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [phase]);

  const skip = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setPhase("done");
  };

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="welcome"
          role="dialog"
          aria-label="Welcome"
          aria-live="polite"
          className="welcome-intro fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          onClick={phase === "play" ? skip : undefined}
          onKeyDown={
            phase === "play"
              ? (e) => {
                  if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
                    e.preventDefault();
                    skip();
                  }
                }
              : undefined
          }
          tabIndex={phase === "play" ? 0 : -1}
        >
          {phase === "play" && (
            <>
              <AnimatePresence mode="wait">
                <motion.p
                  key={GREETINGS[index]}
                  initial={{ opacity: 0, filter: "blur(12px)", scale: 0.94 }}
                  animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                  exit={{ opacity: 0, filter: "blur(10px)", scale: 1.03 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="welcome-word select-none px-6 text-center text-[clamp(2.75rem,12vw,5.5rem)] font-semibold tracking-tight text-white"
                >
                  {GREETINGS[index]}
                </motion.p>
              </AnimatePresence>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.45 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute right-0 bottom-[max(1.75rem,env(safe-area-inset-bottom))] left-0 text-center text-[11px] tracking-[0.18em] text-white/50 uppercase"
              >
                Tap to skip
              </motion.p>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
