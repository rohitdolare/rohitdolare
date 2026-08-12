import { cn } from "@/lib/utils";

/** Soft chessboard vignette — hobbies / chess column. */
export function CheckerMist({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgb(var(--accent-rgb) / 0.35) 25%, transparent 25%),
            linear-gradient(-45deg, rgb(var(--accent-rgb) / 0.35) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgb(var(--accent-rgb) / 0.35) 75%),
            linear-gradient(-45deg, transparent 75%, rgb(var(--accent-rgb) / 0.35) 75%)
          `,
          backgroundSize: "28px 28px",
          backgroundPosition: "0 0, 0 14px, 14px -14px, -14px 0",
          maskImage:
            "radial-gradient(ellipse 65% 70% at 30% 45%, black 15%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 70% at 30% 45%, black 15%, transparent 72%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 50% 55% at 25% 40%, rgb(var(--accent-rgb) / 0.08), transparent 65%)",
        }}
      />
    </div>
  );
}
