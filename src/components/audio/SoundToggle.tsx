"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VolumeX } from "lucide-react";
import {
  createAmbientEngine,
  readAmbientPreference,
  writeAmbientPreference,
} from "@/lib/ambientAudio";
import { cn } from "@/lib/utils";

const WAVE_BARS = 5;

function SoundWave({
  engine,
  active,
  pending,
}: {
  engine: ReturnType<typeof createAmbientEngine> | null;
  active: boolean;
  pending: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dataRef = useRef(new Uint8Array(new ArrayBuffer(128)));

  useEffect(() => {
    if (!active && !pending) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let t = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = 22;
      const h = 16;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(canvas).color || "#7ee0ff";

      const levels = new Array<number>(WAVE_BARS).fill(0.35);
      const hasLive = active && engine?.getWaveform(dataRef.current);

      if (hasLive) {
        const data = dataRef.current;
        const slice = Math.floor(data.length / WAVE_BARS);
        for (let i = 0; i < WAVE_BARS; i++) {
          let peak = 0;
          const start = i * slice;
          for (let j = start; j < start + slice; j++) {
            peak = Math.max(peak, Math.abs(data[j]! - 128));
          }
          levels[i] = 0.22 + Math.min(1, peak / 48) * 0.78;
        }
      } else {
        t += 0.08;
        for (let i = 0; i < WAVE_BARS; i++) {
          levels[i] =
            0.28 +
            (0.5 + 0.5 * Math.sin(t + i * 0.9)) * (pending ? 0.35 : 0.55);
        }
      }

      const barW = 2.2;
      const gap = (w - WAVE_BARS * barW) / (WAVE_BARS + 1);

      for (let i = 0; i < WAVE_BARS; i++) {
        const barH = Math.max(3, levels[i]! * h);
        const x = gap + i * (barW + gap);
        const y = (h - barH) / 2;
        const r = 1.1;
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + barW, y, x + barW, y + barH, r);
        ctx.arcTo(x + barW, y + barH, x, y + barH, r);
        ctx.arcTo(x, y + barH, x, y, r);
        ctx.arcTo(x, y, x + barW, y, r);
        ctx.closePath();
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [active, pending, engine]);

  return (
    <canvas
      ref={canvasRef}
      className="sound-wave-canvas"
      aria-hidden
      width={22}
      height={16}
    />
  );
}

export function SoundToggle() {
  const engineRef = useRef<ReturnType<typeof createAmbientEngine> | null>(null);
  const enabledRef = useRef(false);
  const toggleFn = useRef<() => Promise<void>>(async () => {});
  const [enabled, setEnabled] = useState(false);
  const [pending, setPending] = useState(false);
  const [ready, setReady] = useState(false);
  const [engineTick, setEngineTick] = useState(0);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const engine = createAmbientEngine();
    engineRef.current = engine;
    setEngineTick((n) => n + 1);

    const wantsOn = readAmbientPreference();
    setEnabled(false);
    setPending(wantsOn);
    setReady(true);
    writeAmbientPreference(wantsOn);

    let armed = wantsOn;

    const startMusic = async () => {
      await engine.start();
      if (!readAmbientPreference()) {
        engine.stop();
        return;
      }
      enabledRef.current = true;
      setEnabled(true);
      setPending(false);
    };

    const resume = () => {
      if (!armed) return;
      armed = false;
      void startMusic();
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };

    if (armed) {
      window.addEventListener("pointerdown", resume);
      window.addEventListener("keydown", resume);
    }

    const onVisibility = () => {
      if (document.hidden) {
        engine.stop();
        return;
      }
      if (enabledRef.current) {
        void engine.start();
        return;
      }
      if (readAmbientPreference()) {
        armed = true;
        setPending(true);
        window.addEventListener("pointerdown", resume);
        window.addEventListener("keydown", resume);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const toggle = async () => {
      if (enabledRef.current) {
        armed = false;
        writeAmbientPreference(false);
        engine.stop();
        enabledRef.current = false;
        setEnabled(false);
        setPending(false);
        return;
      }

      armed = false;
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      writeAmbientPreference(true);
      await startMusic();
    };
    toggleFn.current = toggle;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "m" && e.key !== "M") return;
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || el?.isContentEditable) return;
      e.preventDefault();
      void toggle();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  if (!ready) return null;

  const active = enabled || pending;

  return (
    <div className="pointer-events-none fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-[60] flex items-end gap-2">
      <AnimatePresence>
        {pending && !enabled && (
          <motion.p
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -4 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none mb-3 hidden rounded-full border border-glass-border bg-glass-strong px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-fg-muted sm:block"
          >
            Tap anywhere · music
          </motion.p>
        )}
      </AnimatePresence>

      <div className="relative">
        {enabled && (
          <>
            <span className="sound-ring sound-ring-a" aria-hidden />
            <span className="sound-ring sound-ring-b" aria-hidden />
          </>
        )}

        <motion.button
          type="button"
          data-cursor="Mute"
          aria-label={enabled ? "Mute background music" : "Play background music"}
          aria-pressed={enabled}
          title={enabled ? "Mute (M)" : "Background music (M)"}
          onClick={() => void toggleFn.current()}
          whileTap={{ scale: 0.94 }}
          className={cn(
            "pointer-events-auto relative flex h-12 w-12 items-center justify-center rounded-full border shadow-lg shadow-black/30 transition",
            active
              ? "border-accent/35 bg-accent/15 text-accent"
              : "border-glass-border bg-glass-strong text-fg-muted hover:border-accent/30 hover:text-fg",
          )}
        >
          {enabled || pending ? (
            <SoundWave
              key={engineTick}
              engine={engineRef.current}
              active={enabled}
              pending={pending && !enabled}
            />
          ) : (
            <VolumeX size={18} strokeWidth={2} aria-hidden />
          )}
        </motion.button>
      </div>
    </div>
  );
}
