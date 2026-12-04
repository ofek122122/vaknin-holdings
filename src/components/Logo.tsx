import { brand } from "../content";

export function Monogram({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <rect x="1" y="1" width="46" height="46" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
      <rect x="4.5" y="4.5" width="39" height="39" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
      <path d="M13 14 L24 35 L35 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      <path d="M18.5 14 L24 24.5 L29.5 14" stroke="currentColor" strokeWidth="0.8" strokeLinecap="square" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/#top" className="flex items-center gap-4">
      <span className={light ? "text-gold-soft" : "text-gold-ink"}>
        <Monogram className="h-[3.25rem] w-[3.25rem] md:h-16 md:w-16" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.7rem] font-bold tracking-[0.2em] md:text-[2.25rem] uppercase transition-colors duration-700 ${
            light ? "text-paper" : "text-night"
          }`}
        >
          {brand.name}
        </span>
        <span
          className={`mt-1.5 text-[0.8rem] font-bold tracking-[0.5em] md:text-[0.9rem] uppercase transition-colors duration-700 ${
            light ? "text-gold-soft" : "text-gold-ink"
          }`}
        >
          {brand.sub}
        </span>
        <span className="sr-only"> — home</span>
      </span>
    </a>
  );
}
