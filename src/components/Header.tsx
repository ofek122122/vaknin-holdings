import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { nav, navCta } from "../content";

export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(solid);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(solid || y > 60);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[var(--ease-lux)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "bg-paper/85 backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div className="container-x flex h-24 items-center justify-between gap-6 md:h-32">
          <Logo light={light} />

          <nav className="hidden items-center gap-10 xl:flex 2xl:gap-12" aria-label="Main">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`link-lux pb-1 whitespace-nowrap text-[0.95rem] font-bold tracking-[0.18em] uppercase transition-colors duration-700 ${
                  light ? "text-paper/85 hover:text-paper" : "text-ink/75 hover:text-night"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={navCta.href}
              className={`btn-lux hidden !px-8 !py-[1.1rem] whitespace-nowrap text-[0.95rem] font-bold tracking-[0.18em] uppercase md:inline-flex ${
                light ? "text-paper" : "text-night"
              }`}
            >
              {navCta.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`relative z-[60] flex h-12 w-12 flex-col items-center justify-center gap-[7px] xl:hidden ${
                light ? "text-paper" : "text-night"
              }`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="menu"
            >
              <span className={`block h-px w-7 bg-current transition-transform duration-500 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block h-px w-7 bg-current transition-transform duration-500 ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
        <div
          className={`h-px w-full transition-colors duration-700 ${
            scrolled && !open ? "bg-line" : "bg-paper/15"
          }`}
        />
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="menu"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-pine px-8 transition-[clip-path,visibility] duration-1000 ease-[var(--ease-lux)] xl:hidden ${
          open ? "visible [clip-path:inset(0_0_0_0)]" : "pointer-events-none invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav className="flex flex-col gap-2" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="overflow-hidden border-b border-paper/10 py-5"
              tabIndex={open ? 0 : -1}
            >
              <span
                className="block font-serif text-5xl font-bold text-paper transition-transform duration-1000 ease-[var(--ease-lux)]"
                style={{ transform: open ? "none" : "translateY(110%)", transitionDelay: open ? `${0.25 + i * 0.07}s` : "0s" }}
              >
                {item.label}
              </span>
            </a>
          ))}

          <a
            href={navCta.href}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="btn-lux solid mt-12 text-[0.95rem] font-bold tracking-[0.2em] uppercase"
          >
            {navCta.label}
          </a>
        </nav>
      </div>
    </>
  );
}
