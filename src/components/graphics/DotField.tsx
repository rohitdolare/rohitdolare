"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type Dot = { x: number; y: number; r: number; delay: number; dur: number };

/** Sparse constellation field — snapshot / spatial “at a glance”. */
export function DotField({ className }: { className?: string }) {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const dots = useMemo(() => {
    const list: Dot[] = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 48; i++) {
      list.push({
        x: rand() * 100,
        y: rand() * 100,
        r: 0.8 + rand() * 1.6,
        delay: rand() * 4,
        dur: 3.5 + rand() * 3.5,
      });
    }
    return list;
  }, []);

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <svg className="h-full w-full opacity-[0.14]" viewBox="0 0 100 100" preserveAspectRatio="none">
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r * 0.35}
            fill="var(--accent)"
            className={reduce ? undefined : "dot-field-pulse"}
            style={
              reduce
                ? undefined
                : {
                    animationDelay: `${d.delay}s`,
                    animationDuration: `${d.dur}s`,
                  }
            }
          />
        ))}
        {dots.slice(0, 16).map((d, i) => {
          const n = dots[(i * 3 + 7) % dots.length]!;
          return (
            <line
              key={`l-${i}`}
              x1={d.x}
              y1={d.y}
              x2={n.x}
              y2={n.y}
              stroke="var(--accent)"
              strokeOpacity="0.12"
              strokeWidth="0.15"
            />
          );
        })}
      </svg>
    </div>
  );
}
