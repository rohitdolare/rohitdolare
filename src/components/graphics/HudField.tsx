"use client";

import { useEffect, useRef } from "react";
import { THEME_EVENT } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Node = { x: number; y: number; r: number; phase: number };

type HudFieldProps = {
  className?: string;
  /** Solid void fill (default) or transparent lines over a photo. */
  variant?: "solid" | "overlay";
};

type Palette = {
  accent: string;
  warm: string;
  bg: string;
  bgRgb: string;
};

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  return {
    accent: styles.getPropertyValue("--accent-rgb").trim() || "126, 224, 255",
    warm: styles.getPropertyValue("--accent-warm-rgb").trim() || "196, 165, 116",
    bg: styles.getPropertyValue("--bg").trim() || "#05070b",
    bgRgb: styles.getPropertyValue("--bg-rgb").trim() || "5, 7, 11",
  };
}

/**
 * Jarvis-style HUD wireframe atmosphere — perspective grid,
 * constellation nodes, scan sweep. Follows CSS theme tokens.
 */
export function HudField({ className, variant = "solid" }: HudFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });
  const overlay = variant === "overlay";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: overlay });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let running = true;
    let start = performance.now();
    let nodes: Node[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let palette = readPalette();
    const isLight = () => document.documentElement.classList.contains("light");

    // Solid mode reads larger/brighter; light theme stays softer for readability
    const getAlphaScale = () => {
      if (overlay) return 0.45;
      return isLight() ? 0.85 : 1.45;
    };

    const seedNodes = () => {
      const count = overlay
        ? w < 640
          ? 10
          : w < 1024
            ? 16
            : 22
        : w < 640
          ? 26
          : w < 1024
            ? 34
            : 44;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random(),
        y: Math.random() * 0.72,
        r: (overlay ? 1 : 1.25) + Math.random() * (overlay ? 1.6 : 2.1),
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      mouse.current.x = e.clientX / Math.max(window.innerWidth, 1);
      mouse.current.y = e.clientY / Math.max(window.innerHeight, 1);
    };

    const onTheme = () => {
      palette = readPalette();
      if (reduced) draw(performance.now());
    };

    const drawGrid = (parallaxX: number, parallaxY: number) => {
      const { accent } = palette;
      const alphaScale = getAlphaScale();
      const horizon = h * 0.42 + parallaxY * 18;
      const vanishX = w * 0.58 + parallaxX * 40;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizon, w, h - horizon);
      ctx.clip();

      const rows = overlay ? 10 : 16;
      for (let i = 0; i <= rows; i++) {
        const t = i / rows;
        const y = horizon + Math.pow(t, 1.65) * (h - horizon);
        const alpha = Math.min(0.28, (0.04 + t * 0.1) * alphaScale);
        ctx.strokeStyle = `rgba(${accent}, ${alpha})`;
        ctx.lineWidth = overlay ? 1 : 1.25;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cols = overlay ? 14 : 20;
      for (let i = 0; i <= cols; i++) {
        const t = i / cols;
        const xBottom = t * w;
        const alpha = Math.min(0.22, (0.03 + Math.abs(t - 0.5) * 0.08) * alphaScale);
        ctx.strokeStyle = `rgba(${accent}, ${alpha})`;
        ctx.lineWidth = overlay ? 1 : 1.25;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizon);
        ctx.lineTo(xBottom, h);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = `rgba(${accent}, ${Math.min(0.35, 0.18 * alphaScale)})`;
      ctx.lineWidth = overlay ? 1 : 1.5;
      ctx.beginPath();
      ctx.moveTo(0, horizon);
      ctx.lineTo(w, horizon);
      ctx.stroke();

      const step = w < 640 ? 44 : 40;
      ctx.strokeStyle = `rgba(${accent}, ${Math.min(0.1, 0.035 * alphaScale)})`;
      ctx.lineWidth = 1;
      for (let x = ((parallaxX * 24) % step) - step; x < w + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, horizon);
        ctx.stroke();
      }
      for (let y = ((parallaxY * 16) % step) - step; y < horizon; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const drawNodes = (t: number, parallaxX: number, parallaxY: number) => {
      const { accent } = palette;
      const alphaScale = getAlphaScale();
      const pts = nodes.map((n) => ({
        x: n.x * w + parallaxX * 28 * (0.5 - n.y),
        y: n.y * h + parallaxY * 16,
        r: n.r,
        phase: n.phase,
        bright: reduced ? 0.55 : 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4 + n.phase)),
      }));

      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          const maxDist = w < 640 ? 110 : 140;
          if (dist > maxDist) continue;
          const a = Math.min(0.22, (1 - dist / maxDist) * 0.12 * alphaScale);
          ctx.strokeStyle = `rgba(${accent}, ${a})`;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }

      for (const p of pts) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${accent}, ${0.15 * p.bright * alphaScale})`;
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = `rgba(${accent}, ${0.55 * p.bright * alphaScale})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawScan = (t: number) => {
      if (reduced) return;
      const { accent } = palette;
      const alphaScale = getAlphaScale();
      const y = ((t * 38) % (h + 80)) - 40;
      const peak = Math.min(0.12, 0.06 * alphaScale);
      const grad = ctx.createLinearGradient(0, y - 40, 0, y + 40);
      grad.addColorStop(0, `rgba(${accent}, 0)`);
      grad.addColorStop(0.5, `rgba(${accent}, ${peak})`);
      grad.addColorStop(1, `rgba(${accent}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, y - 40, w, 80);

      ctx.strokeStyle = `rgba(${accent}, ${0.12 * alphaScale})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    };

    const drawAccentOrb = (parallaxX: number, parallaxY: number) => {
      if (overlay) return;
      const { accent, warm } = palette;
      const cx = (w < 640 ? w * 0.5 : w * 0.68) + parallaxX * 20;
      const cy = (w < 640 ? h * 0.32 : h * 0.26) + parallaxY * 14;
      const r = Math.min(w, h) * (w < 640 ? 0.38 : 0.28);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const glow = isLight() ? 0.08 : 0.14;
      g.addColorStop(0, `rgba(${accent}, ${glow})`);
      g.addColorStop(0.45, `rgba(${warm}, ${isLight() ? 0.04 : 0.05})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawVignette = () => {
      if (overlay) return;
      const { bgRgb } = palette;
      const g = ctx.createRadialGradient(
        w * 0.5,
        h * 0.4,
        h * 0.12,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.8,
      );
      g.addColorStop(0, `rgba(${bgRgb}, 0)`);
      g.addColorStop(0.55, `rgba(${bgRgb}, 0.18)`);
      g.addColorStop(1, `rgba(${bgRgb}, 0.72)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    const draw = (now: number) => {
      if (!running) return;
      const t = reduced ? 0 : (now - start) / 1000;
      const parallaxX = reduced ? 0 : (mouse.current.x - 0.5) * 2;
      const parallaxY = reduced ? 0 : (mouse.current.y - 0.5) * 2;

      if (overlay) {
        ctx.clearRect(0, 0, w, h);
      } else {
        ctx.fillStyle = palette.bg;
        ctx.fillRect(0, 0, w, h);
      }

      drawAccentOrb(parallaxX, parallaxY);
      drawGrid(parallaxX, parallaxY);
      drawNodes(t, parallaxX, parallaxY);
      drawScan(t);
      drawVignette();

      if (!reduced) frame = requestAnimationFrame(draw);
    };

    resize();
    draw(performance.now());

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener(THEME_EVENT, onTheme);

    const mo = new MutationObserver(onTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(THEME_EVENT, onTheme);
      mo.disconnect();
    };
  }, [overlay]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden
    />
  );
}
