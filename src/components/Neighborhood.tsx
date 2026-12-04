import Lines from "./Lines";
import { neighborhood } from "../content";

export default function Neighborhood() {
  return (
    <section className="bg-pine pt-28 pb-20 text-paper md:pt-40 md:pb-28">
      {/* slogan first… */}
      <div className="container-x text-center">
        <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-soft">{neighborhood.eyebrow}</p>
        <h2 data-reveal="lines" className="mx-auto mt-8 max-w-4xl font-serif text-[clamp(2.8rem,6.4vw,6.4rem)] leading-[1] font-bold">
          <Lines lines={[neighborhood.titleA]} />
          <span className="text-gold-soft italic">
            <Lines lines={[neighborhood.titleB]} delay={0.12} />
          </span>
        </h2>
        <span data-reveal="rule" className="mx-auto mt-12 block h-px w-24 bg-gold" style={{ transformOrigin: "center" }} />
        <p
          data-reveal="fade"
          className="mx-auto mt-12 max-w-2xl font-serif text-[1.6rem] leading-relaxed text-paper/90 md:text-[1.85rem]"
          style={{ "--d": "0.2s" } as React.CSSProperties}
        >
          {neighborhood.body}
        </p>
      </div>

      {/* …then the whole image, uncropped */}
      <div className="container-x mt-16 md:mt-24">
        <figure className="-mx-6 sm:mx-0">
          <div data-reveal="image" className="overflow-hidden">
            <div>
              <img
                src={neighborhood.image}
                alt={neighborhood.imageAlt}
                loading="eager" decoding="async"
                width={1672}
                height={941}
                className="block h-auto w-full"
              />
            </div>
          </div>
          <figcaption data-reveal="fade" className="mt-6 px-6 text-center text-[0.95rem] sm:px-0 leading-relaxed tracking-wide text-paper/55">
            {neighborhood.disclaimer}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
