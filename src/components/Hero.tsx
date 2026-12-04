import { ArrowRight } from "lucide-react";
import Lines from "./Lines";
import { about, hero, highlights } from "../content";

export default function Hero({ ready }: { ready: boolean }) {
  const v = ready ? "is-visible" : "";
  return (
    <section id="top" className="bg-forest text-paper">
      {/* 1 — the opening photo on its own, clear, no text over it */}
      <div className="relative h-[max(20rem,min(100svh,71.8vw))] overflow-hidden bg-pine">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className={`h-full w-full object-cover object-[center_40%] transition-transform duration-[2.4s] ease-[var(--ease-lux)] ${
            ready ? "scale-100" : "scale-110"
          }`}
          fetchPriority="high"
        />
        {/* only a light shade at the top so the menu stays readable */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-pine/75 via-pine/30 to-transparent" />
        {/* scroll cue */}
        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
          <span className="relative block h-14 w-px overflow-hidden bg-paper/25">
            <span className="scroll-cue absolute inset-0 block bg-paper" />
          </span>
        </div>
      </div>

      {/* 2 — green band with the slogan */}
      <div className="relative overflow-hidden">
        <div className="container-x pt-20 pb-16 md:pt-28 md:pb-24">
          <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${v}`}>
            <span data-reveal="rule" className={`block h-px w-14 bg-gold ${v}`} style={{ "--d": "0.2s" } as React.CSSProperties} />
            <span data-reveal="fade" className={`font-sans text-[0.875rem] font-bold tracking-[0.16em] sm:text-[0.95rem] sm:tracking-[0.18em] uppercase text-gold-soft ${v}`} style={{ "--d": "0.25s" } as React.CSSProperties}>
              {hero.eyebrow.split(" · ").map((part, i, all) => (
                <span key={part}>
                  <span className="whitespace-nowrap">
                    {part}
                    {i < all.length - 1 && " ·"}
                  </span>
                  {i < all.length - 1 && " "}
                </span>
              ))}
            </span>
            <span data-reveal="fade" className={`font-sans text-[0.875rem] font-bold tracking-[0.16em] sm:text-[0.95rem] sm:tracking-[0.18em] uppercase text-paper/65 ${v}`} style={{ "--d": "0.35s" } as React.CSSProperties}>
              Formed {about.formed.year} · New York
            </span>
          </div>

          <h1 className={`mt-8 max-w-5xl font-serif text-[clamp(2.35rem,7vw,7.2rem)] leading-[0.98] font-bold tracking-[-0.025em] ${v}`}>
            <Lines lines={["Every home begins", "with a dream."]} delay={0.35} step={0.1} />
            <span className="text-gold-soft italic">
              <Lines lines={["Every dream begins", "with land."]} delay={0.55} step={0.1} />
            </span>
          </h1>
          <span className="sr-only">
            {hero.titleA} {hero.titleB}
          </span>

          <div className="mt-12 grid items-end gap-10 md:mt-16 lg:grid-cols-12">
            <div data-reveal="fade" className={`lg:col-span-6 ${v}`} style={{ "--d": "0.9s" } as React.CSSProperties}>
              <p className="font-serif text-[1.7rem] leading-snug text-paper md:text-[2rem]">{hero.lead}</p>
              <p className="mt-4 max-w-xl text-[1.3rem] md:text-[1.45rem] leading-relaxed text-paper/75">{hero.body}</p>
            </div>
            <div
              data-reveal="fade"
              className={`flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:col-span-6 lg:justify-end ${v}`}
              style={{ "--d": "1.05s" } as React.CSSProperties}
            >
              <a href={hero.primary.href} className="btn-lux solid text-[0.88rem] font-bold tracking-[0.18em] uppercase sm:text-[0.95rem] sm:tracking-[0.2em] sm:whitespace-nowrap justify-center lg:min-w-[21rem]">
                {hero.primary.label}
                <ArrowRight size={17} strokeWidth={1.5} />
              </a>
              <a href={hero.secondary.href} className="btn-lux text-[0.88rem] font-bold tracking-[0.18em] text-paper uppercase sm:text-[0.95rem] sm:tracking-[0.2em] sm:whitespace-nowrap justify-center lg:min-w-[21rem]">
                {hero.secondary.label}
              </a>
            </div>
          </div>
        </div>

        {/* three highlights */}
        <div className="border-t border-paper/15">
          <div className="container-x grid grid-cols-1 sm:grid-cols-3">
            {highlights.items.map((item, i) => (
              <div
                key={item}
                data-reveal="fade"
                className={`flex items-center gap-5 py-7 sm:py-9 ${i > 0 ? "border-t border-paper/10 sm:border-t-0 sm:border-l sm:pl-8" : ""} ${v}`}
                style={{ "--d": `${1.2 + i * 0.12}s` } as React.CSSProperties}
              >
                <span className="font-serif text-3xl text-gold-soft italic">{["I", "II", "III"][i]}</span>
                <span className="font-serif text-[1.35rem] leading-snug text-paper md:text-[1.5rem]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
