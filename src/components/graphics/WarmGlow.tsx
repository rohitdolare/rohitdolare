import { cn } from "@/lib/utils";

/** Soft warm radial wash — about / human portrait mood. */
export function WarmGlow({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="absolute -left-16 top-0 h-56 w-56 rounded-full opacity-40 blur-3xl sm:h-72 sm:w-72"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--accent-warm-rgb) / 0.35) 0%, rgb(var(--accent-rgb) / 0.08) 45%, transparent 70%)",
        }}
      />
      <div
        className="absolute right-0 bottom-0 h-40 w-40 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--accent-rgb) / 0.2) 0%, transparent 65%)",
        }}
      />
    </div>
  );
}
