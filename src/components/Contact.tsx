import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";
import Lines from "./Lines";
import ContactModal from "./ContactModal";
import { Monogram } from "./Logo";
import { contact } from "../content";

export default function Contact() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-pine py-32 text-center text-paper md:py-48">
      {/* giant monogram watermark */}
      <div
        data-parallax="0.1"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-gold/[0.22]"
        aria-hidden="true"
      >
        <Monogram className="h-[21rem] w-[21rem] max-w-none sm:h-[46rem] sm:w-[46rem]" />
      </div>

      <div className="container-x">
        <p data-reveal="fade" className="font-sans text-[1.05rem] font-bold tracking-[0.2em] uppercase sm:text-[1.2rem] text-gold-soft">{contact.eyebrow}</p>
        <h2 data-reveal="lines" className="mx-auto mt-8 max-w-5xl font-serif text-[clamp(3rem,7vw,7rem)] leading-[0.98] font-bold">
          <Lines lines={["Give your dream"]} />
          <span className="text-gold-soft italic">
            <Lines lines={["a place to grow."]} delay={0.12} />
          </span>
        </h2>
        <p data-reveal="fade" className="mx-auto mt-12 max-w-xl font-serif text-2xl leading-relaxed font-normal text-paper/80" style={{ "--d": "0.2s" } as React.CSSProperties}>
          {contact.body}
        </p>

        <div data-reveal="fade" className="mt-14" style={{ "--d": "0.35s" } as React.CSSProperties}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            className="btn-lux solid text-[0.95rem] font-bold tracking-[0.2em] uppercase"
          >
            {contact.cta}
            <ArrowRight size={16} strokeWidth={1.25} />
          </button>

          {contact.email || contact.phone ? (
            <div className="mt-10 flex flex-col items-center justify-center gap-4 text-paper/80 sm:flex-row sm:gap-12">
              {contact.email && <a href={`mailto:${contact.email}`} className="link-lux">{contact.email}</a>}
              {contact.phone && <a href={`tel:${contact.phone}`} className="link-lux">{contact.phone}</a>}
            </div>
          ) : null}
        </div>
      </div>
      <ContactModal open={open} onClose={close} />
    </section>
  );
}
