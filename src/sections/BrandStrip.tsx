import logoBlack from "../assets/integrito-mark-black.svg";
import logoWhite from "../assets/integrito-mark-white.svg";
import { goToDetector } from "../components/InlineCta";
import { PAGE_HASH, usePage } from "../page";
import "./BrandStrip.css";

const TOOLS = [
  { name: "AI Text Detector", body: "See which sentences look AI-generated.", page: "text" },
  { name: "AI Image Detector", body: "See where the AI traces are in a picture.", page: "image" },
  { name: "Plagiarism Checker", body: "Check originality in the same report.", page: null },
] as const;

/**
 * Who Integrito is, right after the steps: logo, brand line and the three tools behind "all in one place".
 * The tool of the current page leads up to its check form; Plagiarism Checker has no page yet, so it is marked "Soon" and is not a link.
 */
function BrandStrip() {
  const current = usePage();
  return (
    <section className="section brand-strip" aria-labelledby="brand-strip-heading">
      <div className="section__container brand-strip__inner">
        <img className="brand-strip__logo brand-strip__logo--light" src={logoBlack} alt="integrito" width={185} height={38} />
        <img className="brand-strip__logo brand-strip__logo--dark" src={logoWhite} alt="integrito" width={185} height={38} />
        <h2 id="brand-strip-heading" className="section__title brand-strip__title">
          AI and originality detection, all in one place.
        </h2>
        <p className="brand-strip__lede">Try Integrito to ensure your world is real.</p>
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
                <div className="brand-strip__tool is-soon">
                  <div>
                    <h3>{t.name}</h3>
                    <p>{t.body}</p>
                  </div>
                  <span className="brand-strip__soon">Soon</span>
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
