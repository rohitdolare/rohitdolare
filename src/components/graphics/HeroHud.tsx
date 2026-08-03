"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Stable SVG numbers — avoids SSR/client float string mismatches. */
function n(v: number) {
  return Number(v.toFixed(3));
}

/**
 * Sci-fi / arc-reactor HUD mark for the hero —
 * portfolio-specific tech identity (JARVIS / Iron Man energy, no IP copy).
 */
export function HeroHud({ className }: { className?: string }) {
  const [reduce, setReduce] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    setReady(true);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div
      className={cn(className)}
      aria-hidden
      style={{
        maskImage:
          "radial-gradient(ellipse 72% 72% at 50% 50%, black 28%, transparent 78%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 72% 72% at 50% 50%, black 28%, transparent 78%)",
      }}
    >
      <svg
        viewBox="0 0 520 520"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="hud-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--bg-elevated)" stopOpacity="0.95" />
            <stop offset="35%" stopColor="var(--accent)" stopOpacity="0.75" />
            <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hud-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--accent-warm)" stopOpacity="0.55" />
          </linearGradient>
          <filter id="hud-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer tick ring */}
        <g
          className={ready && !reduce ? "hud-spin-slow" : undefined}
          style={{ transformOrigin: "260px 260px" }}
        >
          {Array.from({ length: 48 }).map((_, i) => {
            const a = (i / 48) * Math.PI * 2;
            const outer = 232;
            const inner = i % 6 === 0 ? 214 : 222;
            return (
              <line
                key={i}
                x1={n(260 + Math.cos(a) * outer)}
                y1={n(260 + Math.sin(a) * outer)}
                x2={n(260 + Math.cos(a) * inner)}
                y2={n(260 + Math.sin(a) * inner)}
                stroke="var(--accent)"
                strokeOpacity={i % 6 === 0 ? 0.55 : 0.22}
                strokeWidth={i % 6 === 0 ? 1.6 : 1}
              />
            );
          })}
          <circle
            cx="260"
            cy="260"
            r="238"
            stroke="url(#hud-ring)"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
        </g>

        {/* Counter-rotating dashed ring */}
        <g
          className={ready && !reduce ? "hud-spin-rev" : undefined}
          style={{ transformOrigin: "260px 260px" }}
        >
          <circle
            cx="260"
            cy="260"
            r="188"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeOpacity="0.35"
            strokeDasharray="6 10"
          />
          <circle
            cx="260"
            cy="260"
            r="168"
            stroke="var(--accent-warm)"
            strokeWidth="0.8"
            strokeOpacity="0.3"
            strokeDasharray="2 12"
          />
        </g>

        {/* Hex frame */}
        <path
          d="M260 95 L385 160 L385 290 L260 355 L135 290 L135 160 Z"
          stroke="var(--accent)"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M260 125 L360 178 L360 282 L260 335 L160 282 L160 178 Z"
          stroke="var(--accent)"
          strokeOpacity="0.16"
          strokeWidth="1"
          className={ready && !reduce ? "hud-pulse" : undefined}
        />

        {/* Corner brackets */}
        {[
          { x: 118, y: 118, sx: 1, sy: 1 },
          { x: 402, y: 118, sx: -1, sy: 1 },
          { x: 118, y: 402, sx: 1, sy: -1 },
          { x: 402, y: 402, sx: -1, sy: -1 },
        ].map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.sx} ${c.sy})`}>
            <path
              d="M0 28 V0 H28"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />
          </g>
        ))}

        {/* Scanning arc */}
        <g
          className={ready && !reduce ? "hud-scan" : undefined}
          style={{ transformOrigin: "260px 260px" }}
        >
          <path
            d="M260 72 A188 188 0 0 1 420 200"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeOpacity="0.55"
            strokeLinecap="round"
            filter="url(#hud-glow)"
          />
        </g>

        {/* Arc reactor core */}
        <circle cx="260" cy="260" r="54" fill="url(#hud-core)" />
        <circle
          cx="260"
          cy="260"
          r="38"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeOpacity="0.7"
          className={ready && !reduce ? "hud-pulse" : undefined}
        />
        <circle
          cx="260"
          cy="260"
          r="24"
          stroke="var(--bg-elevated)"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <circle cx="260" cy="260" r="10" fill="var(--bg-elevated)" fillOpacity="0.95" filter="url(#hud-glow)" />

        {/* Inner reactor spokes */}
        <g stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1.2">
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={n(260 + Math.cos(a) * 14)}
                y1={n(260 + Math.sin(a) * 14)}
                x2={n(260 + Math.cos(a) * 34)}
                y2={n(260 + Math.sin(a) * 34)}
              />
            );
          })}
        </g>

        {/* Tiny HUD readouts */}
        <text
          x="148"
          y="150"
          fill="var(--accent)"
          fillOpacity="0.45"
          fontSize="9"
          fontFamily="ui-monospace, monospace"
          letterSpacing="1.5"
        >
          SYS.OK
        </text>
        <text
          x="330"
          y="372"
          fill="var(--accent-warm)"
          fillOpacity="0.4"
          fontSize="9"
          fontFamily="ui-monospace, monospace"
          letterSpacing="1.5"
        >
          CORE.01
        </text>
      </svg>
    </div>
  );
}
