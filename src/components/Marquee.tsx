import { marquee } from "../content";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="marquee-wrap overflow-hidden border-b border-line bg-ivory py-7" aria-hidden="true">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className="px-8 font-serif text-3xl font-bold text-night italic md:text-4xl">{w}</span>
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-gold-ink" aria-hidden="true">
                  <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
