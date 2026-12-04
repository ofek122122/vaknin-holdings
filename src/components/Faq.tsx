import { useState } from "react";
import Lines from "./Lines";
import { faq } from "../content";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper py-28 md:py-44">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-ink">{faq.eyebrow}</p>
          <h2 data-reveal="lines" className="mt-7 font-serif text-[clamp(2.4rem,4.2vw,4.6rem)] leading-[1.02] font-bold text-night">
            <Lines lines={[faq.titleA]} />
            <span className="text-gold-ink italic">
              <Lines lines={["Straightforward", "questions."]} delay={0.1} />
            </span>
          </h2>
          <p data-reveal="fade" className="mt-8 max-w-xs text-[1.3rem] leading-relaxed text-mute" style={{ "--d": "0.2s" } as React.CSSProperties}>
            {faq.intro}
          </p>
        </div>

        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faq.items.map((item, i) => {
            const open = openIndex === i;
            const id = `faq-${i}`;
            return (
              <li
                key={item.q}
                data-reveal="fade"
                className="border-b border-line"
                style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={id}
                    id={`${id}-q`}
                    className="group flex w-full items-center gap-6 py-8 text-left"
                  >
                    <span className="w-8 shrink-0 font-serif text-lg text-gold-ink italic">0{i + 1}</span>
                    <span className="flex-1 font-serif text-[1.55rem] leading-snug text-night transition-transform duration-700 ease-[var(--ease-lux)] group-hover:translate-x-1.5 md:text-[1.85rem]">
                      {item.q}
                    </span>
                    <span className="relative h-5 w-5 shrink-0" aria-hidden="true">
                      <span className="absolute top-1/2 left-0 h-px w-5 bg-night" />
                      <span
                        className={`absolute top-1/2 left-0 h-px w-5 bg-night transition-transform duration-700 ease-[var(--ease-lux)] ${
                          open ? "rotate-0" : "rotate-90"
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-lux)] ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-2xl pb-9 pl-14 text-[1.25rem] leading-[1.85] text-ink/75 transition-opacity duration-700 ${
                        open ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
