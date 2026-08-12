"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Stable SVG numbers — avoids SSR/client float string mismatches. */
function n(v: number) {
  return Number(v.toFixed(3));
}

const ORBIT_NODES = [
  { radius: 238, size: 5, angle: 20 },
  { radius: 188, size: 3.5, angle: 200 },
  { radius: 150, size: 4, angle: 110 },
];

/**
 * Orbit mark for the hero — concentric rings with a few slow-drifting
 * nodes. Calmer replacement for the earlier arc-reactor treatment.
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
          "radial-gradient(ellipse 72% 72% at 50% 50%, black 30%, transparent 78%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 72% 72% at 50% 50%, black 30%, transparent 78%)",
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
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft core glow */}
        <circle cx="260" cy="260" r="140" fill="url(#hud-core)" />

        {/* Concentric rings */}
        <circle
          cx="260"
          cy="260"
          r="238"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeOpacity="0.16"
        />
        <circle
          cx="260"
          cy="260"
          r="188"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeOpacity="0.22"
          strokeDasharray="3 9"
        />
        <circle
          cx="260"
          cy="260"
          r="150"
          stroke="var(--accent-warm)"
          strokeWidth="1"
          strokeOpacity="0.2"
        />

        {/* Slow-orbiting nodes, one ring rotating each direction */}
        <g
          className={ready && !reduce ? "hud-spin-slow" : undefined}
          style={{ transformOrigin: "260px 260px" }}
        >
          {ORBIT_NODES.slice(0, 2).map((node) => {
            const a = (node.angle * Math.PI) / 180;
            return (
              <circle
                key={node.radius}
                cx={n(260 + Math.cos(a) * node.radius)}
                cy={n(260 + Math.sin(a) * node.radius)}
                r={node.size}
                fill="var(--accent)"
                fillOpacity="0.6"
                className={ready && !reduce ? "hud-pulse" : undefined}
              />
            );
          })}
        </g>
        <g
          className={ready && !reduce ? "hud-spin-rev" : undefined}
          style={{ transformOrigin: "260px 260px" }}
        >
          {ORBIT_NODES.slice(2).map((node) => {
            const a = (node.angle * Math.PI) / 180;
            return (
              <circle
                key={node.radius}
                cx={n(260 + Math.cos(a) * node.radius)}
                cy={n(260 + Math.sin(a) * node.radius)}
                r={node.size}
                fill="var(--accent-warm)"
                fillOpacity="0.65"
              />
            );
          })}
        </g>

        {/* Reactor-style center point */}
        <circle
          cx="260"
          cy="260"
          r="30"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeOpacity="0.4"
          className={ready && !reduce ? "hud-pulse" : undefined}
        />
        <circle cx="260" cy="260" r="4" fill="var(--accent)" fillOpacity="0.8" />
      </svg>
    </div>
  );
}
