import Lines from "./Lines";
import { about } from "../content";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-paper py-28 md:py-44">
      {/* watermark year */}
      <span
        data-parallax="0.12"
        className="pointer-events-none absolute -right-8 top-16 font-serif text-[clamp(10rem,26vw,24rem)] leading-none font-bold text-gold/[0.16] select-none"
        aria-hidden="true"
      >
        {about.formed.year}
      </span>

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-ink">{about.eyebrow}</p>
          <h2 data-reveal="lines" className="mt-7 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] font-bold text-night">
            <Lines lines={["Vaknin", "Holdings LLC"]} />
          </h2>

          <div data-reveal="fade" className="mt-14 flex items-end gap-6" style={{ "--d": "0.2s" } as React.CSSProperties}>
            <span
              data-count={about.formed.year}
              data-from="1900"
              className="font-serif text-[5.5rem] leading-none font-bold text-gold-ink tabular-nums"
            >
              {about.formed.year}
            </span>
            <span className="label mb-3 max-w-[9rem] leading-relaxed text-mute">{about.formed.label}</span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p
            data-reveal="fade"
            className="font-serif text-[1.4rem] leading-[1.5] font-normal text-ink sm:text-[1.65rem] md:text-[2rem]"
          >
            {about.body}
          </p>

          <dl className="mt-16 grid gap-0 sm:grid-cols-3">
            {about.facts.map((f, i) => (
              <div
                key={f.label}
                data-reveal="fade"
                className="border-t border-line py-6 sm:pr-6"
                style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
              >
                <dt className="label text-mute">{f.label}</dt>
                <dd className="mt-3 font-serif text-xl leading-snug text-night">{f.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-10">
            {about.activities.map((a, i) => (
              <li
                key={a}
                data-reveal="fade"
                className="group flex items-center justify-between border-b border-line py-5"
                style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
              >
                <span className="flex items-center gap-5">
                  <span className="font-serif text-lg text-gold-ink italic">0{i + 1}</span>
                  <span className="text-[1.3rem] text-ink transition-transform duration-700 ease-[var(--ease-lux)] group-hover:translate-x-2">
                    {a}
                  </span>
                </span>
                <span className="h-px w-8 bg-gold transition-all duration-700 ease-[var(--ease-lux)] group-hover:w-16" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
