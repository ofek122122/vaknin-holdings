import Lines from "./Lines";
import { vision } from "../content";

export default function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden bg-ivory py-28 md:py-44">
      <div className="container-x grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-ink">{vision.eyebrow}</p>
          <h2 data-reveal="lines" className="mt-7 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] font-bold text-night">
            <Lines lines={["You see an", "open field."]} />
            <span className="text-gold-ink italic">
              <Lines lines={["We see a", "beginning."]} delay={0.18} />
            </span>
          </h2>
          <div className="mt-10 space-y-5 text-[1.25rem] md:text-[1.35rem] leading-[1.85] text-ink/80">
            {vision.paragraphs.map((p, i) => (
              <p key={i} data-reveal="fade" style={{ "--d": `${0.1 + i * 0.1}s` } as React.CSSProperties}>
                {p}
              </p>
            ))}
          </div>
          <blockquote data-reveal="lines" className="mt-14 border-l border-gold pl-7 font-serif text-[1.9rem] leading-[1.25] text-night">
            <Lines lines={[vision.quoteA, <em key="q">{vision.quoteB}</em>]} />
          </blockquote>
        </div>

        <figure className="relative lg:col-span-7 lg:col-start-6 lg:pl-8">
          {/* offset gold frame */}
          <div
            data-reveal="fade"
            className="absolute -top-6 -right-6 bottom-12 left-10 hidden border border-gold/50 sm:block lg:left-16"
            style={{ "--d": "0.5s" } as React.CSSProperties}
            aria-hidden="true"
          />
          {/* 2 × 2 collage — every photo shown whole */}
          <div className="relative grid grid-cols-2 gap-2 sm:gap-3">
            {vision.collage.map((img, i) => (
              <div
                key={img.src}
                data-reveal="image"
                className="aspect-[3/2] overflow-hidden bg-line"
                style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}
              >
                <div className="h-full w-full">
                  <img src={img.src} alt={img.alt} loading="eager" decoding="async" className="h-full w-full object-cover" />
                </div>
              </div>
            ))}
          </div>
          <figcaption data-reveal="fade" className="label mt-6 text-mute" style={{ "--d": "0.4s" } as React.CSSProperties}>
            {vision.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
