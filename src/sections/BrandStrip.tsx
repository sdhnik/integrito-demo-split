import logoBlack from "../assets/integrito-mark-black.svg";
import logoWhite from "../assets/integrito-mark-white.svg";
import { goToDetector } from "../components/InlineCta";
import { BRAND_LEDE, BRAND_TITLE, TOOLS } from "../data/brand";
import { PAGE_HASH, usePage } from "../page";
import "./BrandStrip.css";

/**
 * Who Integrito is, right after the steps: logo, brand line and the three tools behind "all in one place".
 * The tool of the current page leads up to its check form; Similarity Checker has no landing page yet, so it is not a link.
 */
function BrandStrip() {
  const current = usePage();
  return (
    <section className="section brand-strip" aria-labelledby="brand-strip-heading">
      <div className="section__container brand-strip__inner">
        <img className="brand-strip__logo brand-strip__logo--light" src={logoBlack} alt="integrito" width={185} height={38} />
        <img className="brand-strip__logo brand-strip__logo--dark" src={logoWhite} alt="integrito" width={185} height={38} />
        <h2 id="brand-strip-heading" className="section__title brand-strip__title">
          {BRAND_TITLE}
        </h2>
        <p className="brand-strip__lede">{BRAND_LEDE}</p>
        <ul className="brand-strip__tools">
          {TOOLS.map((t) => (
            <li key={t.name}>
              {t.page ? (
                <a
                  className="brand-strip__tool"
                  href={PAGE_HASH[t.page]}
                  onClick={(e) => {
                    if (t.page !== current) return;
                    e.preventDefault();
                    goToDetector();
                  }}
                >
                  <div>
                    <h3>{t.name}</h3>
                    <p>{t.body}</p>
                  </div>
                  <span className="brand-strip__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </a>
              ) : (
                <div className="brand-strip__tool is-plain">
                  <div>
                    <h3>{t.name}</h3>
                    <p>{t.body}</p>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default BrandStrip;
