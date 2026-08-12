import { cn } from "@/lib/utils";

/** Subtle film grain / noise — photography column. */
export function FilmGrain({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="film-grain absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`,
        }}
      />
      <svg
        className="absolute top-1/2 left-1/2 h-[min(18rem,80%)] w-[min(18rem,80%)] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="78" stroke="var(--accent)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="52" stroke="var(--accent-warm)" strokeWidth="0.6" strokeOpacity="0.8" />
        <circle cx="100" cy="100" r="22" stroke="var(--accent)" strokeWidth="0.5" strokeOpacity="0.5" />
      </svg>
    </div>
  );
}
