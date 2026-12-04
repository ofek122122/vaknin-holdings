import { Monogram } from "./Logo";

export default function Intro({ done }: { done: boolean }) {
  return (
    <div className={`intro ${done ? "done" : ""}`} aria-hidden="true">
      <div className="flex flex-col items-center text-gold-soft">
        <div className="intro-mark flex flex-col items-center">
          <Monogram className="h-14 w-14" />
          <span className="mt-6 font-serif text-3xl tracking-[0.42em] text-paper uppercase">Vaknin</span>
        </div>
        <span className="intro-rule my-4 block h-px w-40 bg-gold" />
        <span className="intro-mark label tracking-[0.6em] text-gold-soft" style={{ animationDelay: "0.55s" }}>
          Holdings
        </span>
      </div>
    </div>
  );
}
