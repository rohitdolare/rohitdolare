"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { THEME_EVENT } from "@/lib/theme";

type TrailPoint = { x: number; y: number; life: number };

export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  const pos = useRef({ x: -200, y: -200 });
  const soft = useRef({ x: -200, y: -200 });
  const trail = useRef<TrailPoint[]>([]);
  const angle = useRef(0);
  const hoverRef = useRef(false);
  const accentRgbRef = useRef("126, 224, 255");

  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    hoverRef.current = hover;
  }, [hover]);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    let frame = 0;
    let lastTrail = 0;

    const syncAccent = () => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue("--accent-rgb")
        .trim();
      if (value) accentRgbRef.current = value;
    };
    syncAccent();
    window.addEventListener(THEME_EVENT, syncAccent);

    const interactiveLabel = (el: Element | null) => {
      if (!el) return "";
      const hit = el.closest(
        "a, button, [role='button'], [data-cursor], .cursor-hover",
      ) as HTMLElement | null;
      if (!hit) return "";
      const custom = hit.getAttribute("data-cursor");
      if (custom) return custom;
      if (hit.tagName === "A") return "Open";
      if (hit.tagName === "BUTTON" || hit.getAttribute("role") === "button") {
        return "Tap";
      }
      return "View";
    };

    const onMove = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      setHidden(false);

      const next = interactiveLabel(e.target as Element | null);
      const isHover = Boolean(next);
      hoverRef.current = isHover;
      setHover(isHover);
      setLabel(next);

      const now = performance.now();
      if (now - lastTrail > 28) {
        trail.current.push({ x: e.clientX, y: e.clientY, life: 1 });
        if (trail.current.length > 18) trail.current.shift();
        lastTrail = now;
      }
    };

    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    const drawTrail = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < trail.current.length; i++) {
        const p = trail.current[i]!;
        p.life *= 0.9;
        const t = p.life;
        if (t < 0.04) continue;
        const r = 1.2 + (1 - t) * 4;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${accentRgbRef.current}, ${t * 0.45})`;
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      trail.current = trail.current.filter((p) => p.life > 0.05);
    };

    const tick = () => {
      soft.current.x += (pos.current.x - soft.current.x) * 0.14;
      soft.current.y += (pos.current.y - soft.current.y) * 0.14;
      angle.current += hoverRef.current ? 1.8 : 0.55;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      if (frameRef.current) {
        frameRef.current.style.transform = `translate3d(${soft.current.x}px, ${soft.current.y}px, 0)`;
      }
      if (shapeRef.current) {
        shapeRef.current.style.transform = `translate(-50%, -50%) rotate(${angle.current}deg)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${soft.current.x}px, ${soft.current.y + 36}px, 0) translate(-50%, 0)`;
      }

      drawTrail();
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      cancelAnimationFrame(frame);
      window.removeEventListener(THEME_EVENT, syncAccent);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={cn("custom-cursor", hidden && "custom-cursor-hidden")}
      aria-hidden
    >
      <canvas ref={canvasRef} className="custom-cursor-trail" />

      <div
        ref={frameRef}
        className={cn(
          "custom-cursor-anchor",
          hover && "is-hover",
          down && "is-down",
        )}
      >
        <div ref={shapeRef} className="custom-cursor-diamond">
          <span className="custom-cursor-corner tl" />
          <span className="custom-cursor-corner tr" />
          <span className="custom-cursor-corner bl" />
          <span className="custom-cursor-corner br" />
        </div>
      </div>

      <div
        ref={coreRef}
        className={cn(
          "custom-cursor-anchor",
          hover && "is-hover",
          down && "is-down",
        )}
      >
        <div className="custom-cursor-core">
          <i />
        </div>
      </div>

      <span
        ref={labelRef}
        className={cn("custom-cursor-label", hover && label && "is-visible")}
      >
        {label}
      </span>
    </div>
  );
}
