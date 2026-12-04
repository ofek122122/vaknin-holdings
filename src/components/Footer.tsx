import Logo from "./Logo";
import { EqualHousingLogo, equalHousingStatement } from "./EqualHousing";
import { brand, company, footer, legalNav, nav } from "../content";

export default function Footer() {
  return (
    <footer className="bg-pine pb-10 text-paper">
      <div className="container-x">
        <div className="h-px w-full bg-paper/10" />
        <div className="flex flex-col items-start gap-10 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo light />
            <p className="mt-5 font-serif text-lg text-paper/65 italic">Vaknin Holdings · {brand.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-10 gap-y-4" aria-label="Footer">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="link-lux label pb-1 text-paper/75 hover:text-paper">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Fair housing */}
        <div className="flex items-start gap-4 border-t border-paper/10 py-8 text-paper/70">
          <EqualHousingLogo className="h-11 w-11 shrink-0 text-paper/80" />
          <p className="max-w-3xl text-[0.95rem] leading-relaxed">{equalHousingStatement}</p>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-paper/10 pt-8 text-[0.95rem] text-paper/65 md:flex-row md:items-center">
          <span>
            {footer.copyright.replace("Vaknin Holdings.", `${company.legalName}.`)} · {company.state}
          </span>
          <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Legal">
            {legalNav.map((l) => (
              <a key={l.href} href={l.href} className="link-lux pb-0.5 hover:text-paper">
                {l.label}
              </a>
            ))}
            <a href="#top" className="link-lux pb-0.5 hover:text-paper">
              Back to top ↑
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
