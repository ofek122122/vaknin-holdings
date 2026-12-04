import Lines from "./Lines";
import { journey } from "../content";

const numerals = ["I", "II", "III", "IV"];

export default function Journey() {
  return (
    <section id="journey" className="relative overflow-hidden border-t border-paper/10 bg-pine py-28 text-paper md:py-44">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-soft">{journey.eyebrow}</p>
            <h2 data-reveal="lines" className="mt-7 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] font-bold">
              <Lines lines={["A clear path starts"]} />
              <span className="text-gold-soft italic">
                <Lines lines={["with the right questions."]} delay={0.1} />
              </span>
            </h2>
          </div>
          <p data-reveal="fade" className="max-w-md font-serif text-[1.6rem] leading-[1.45] text-paper/85 md:text-[1.8rem] lg:col-span-5 lg:col-start-8" style={{ "--d": "0.2s" } as React.CSSProperties}>
            {journey.intro}
          </p>
        </div>

        <span data-reveal="rule" className="mt-20 block h-px w-full bg-paper/15" />

        <ol className="grid md:grid-cols-2 xl:grid-cols-4">
          {journey.steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal="fade"
              className={`group relative border-paper/10 py-12 md:px-8 xl:py-16 ${i > 0 ? "border-t md:border-t-0" : ""} ${
                i % 2 === 1 ? "md:border-l" : ""
              } ${i > 1 ? "md:border-t xl:border-t-0" : ""} ${i > 0 ? "xl:border-l" : ""} ${i % 2 === 0 ? "md:pl-0 xl:pl-8" : ""} ${
                i === 0 ? "xl:pl-0" : ""
              }`}
              style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}
            >
              <span className="absolute top-0 left-0 h-px w-0 bg-gold transition-all duration-1000 ease-[var(--ease-lux)] group-hover:w-full" />
              <span className="font-serif text-6xl font-bold text-gold-soft/80 italic transition-colors duration-700 group-hover:text-gold-soft">
                {numerals[i]}
              </span>
              <h3 className="mt-10 font-serif text-[1.9rem] leading-tight font-bold">{step.title}</h3>
              <p className="mt-5 text-[1.25rem] leading-[1.75] text-paper/75 transition-colors duration-700 group-hover:text-paper/90">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
