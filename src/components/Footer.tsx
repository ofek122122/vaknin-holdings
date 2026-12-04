import Logo from "./Logo";
import { brand, footer, nav } from "../content";

export default function Footer() {
  return (
    <footer className="bg-night pb-10 text-paper">
      <div className="container-x">
        <div className="h-px w-full bg-paper/10" />
        <div className="flex flex-col items-start gap-10 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo light />
            <p className="mt-5 font-serif text-lg text-paper/55 italic">Vaknin Holdings · {brand.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-10 gap-y-4" aria-label="Footer">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="link-lux label pb-1 text-paper/65 hover:text-paper">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-paper/10 pt-8 text-sm tracking-wide text-paper/40 sm:flex-row">
          <span>{footer.copyright}</span>
          <a href="#top" className="link-lux label self-start text-paper/55 hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
