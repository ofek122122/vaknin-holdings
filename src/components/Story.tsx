import Lines from "./Lines";
import { story } from "../content";

export default function Story() {
  return (
    <section className="bg-ivory py-28 md:py-40">
      {/* slogan on the left, story on the right… */}
      <div className="container-x grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-ink">{story.eyebrow}</p>
          <h2 data-reveal="lines" className="mt-7 font-serif text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.02] font-bold text-night">
            <Lines lines={["What begins", "as a dream"]} />
            <span className="text-gold-ink italic">
              <Lines lines={["can become a home."]} delay={0.18} />
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <span data-reveal="rule" className="mb-8 block h-px w-20 bg-gold" />
          <p
            data-reveal="fade"
            className="font-serif text-[1.6rem] leading-[1.5] text-ink md:text-[1.85rem]"
            style={{ "--d": "0.15s" } as React.CSSProperties}
          >
            {story.body}
          </p>
        </div>
      </div>

      {/* …then the whole family and their home, uncropped */}
      <div className="container-x mt-16 md:mt-20">
        <figure className="-mx-6 sm:mx-0">
          <div data-reveal="image" className="overflow-hidden">
            <div>
              <img
                src={story.image}
                alt={story.imageAlt}
                loading="eager" decoding="async"
                width={1672}
                height={941}
                className="block h-auto w-full"
              />
            </div>
          </div>
          <figcaption data-reveal="fade" className="mt-6 px-6 text-center text-[0.95rem] sm:px-0 leading-relaxed tracking-wide text-mute">
            {story.disclaimer}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
