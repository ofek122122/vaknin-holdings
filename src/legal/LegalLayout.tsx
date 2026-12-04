import type { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const LAST_UPDATED = "December 4, 2026";

export function LegalLayout({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-pine focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Header solid />
      <main id="main" className="bg-paper pt-36 pb-28 md:pt-44 md:pb-36">
        <span id="top" />
        <article className="container-x">
          <div className="max-w-3xl">
            <p className="label text-gold-ink">{eyebrow}</p>
            <h1 className="mt-6 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.05] font-bold text-night">{title}</h1>
            <p className="mt-6 text-[0.95rem] text-mute">Last updated: {LAST_UPDATED}</p>
            <div className="mt-8 font-serif text-[1.35rem] leading-[1.55] text-ink md:text-[1.5rem]">{intro}</div>
          </div>
          <div className="legal mt-14 max-w-3xl border-t border-line pt-4">{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-line py-10">
      <h2 className="font-serif text-[1.65rem] leading-snug font-bold text-night md:text-[1.9rem]">{title}</h2>
      <div className="mt-5 space-y-4 text-[1.15rem] leading-[1.8] text-ink/85 [&_a]:text-gold-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-night [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}
