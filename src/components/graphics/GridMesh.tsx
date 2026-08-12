import { cn } from "@/lib/utils";

type GridMeshProps = {
  className?: string;
  /** `blueprint` = orthographic; `circuit` = diagonal tech lines */
  variant?: "blueprint" | "circuit";
};

/** Faint tech / blueprint grid for experience & projects. */
export function GridMesh({ className, variant = "blueprint" }: GridMeshProps) {
  if (variant === "circuit") {
    return (
      <div
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        aria-hidden
      >
        <svg className="h-full w-full opacity-[0.12]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit-grid" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
              <path
                d="M0 24 H48 M24 0 V48"
                stroke="var(--accent)"
                strokeWidth="0.6"
                strokeOpacity="0.55"
                fill="none"
              />
              <circle cx="24" cy="24" r="1.4" fill="var(--accent)" fillOpacity="0.45" />
            </pattern>
            <linearGradient id="circuit-fade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="40%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.2" />
            </linearGradient>
            <mask id="circuit-mask">
              <rect width="100%" height="100%" fill="url(#circuit-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-grid)" mask="url(#circuit-mask)" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.11]"
        style={{
          backgroundImage: `
            linear-gradient(rgb(var(--accent-rgb) / 0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgb(var(--accent-rgb) / 0.35) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 70% 65% at 20% 30%, black 10%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 65% at 20% 30%, black 10%, transparent 70%)",
        }}
      />
    </div>
  );
}
