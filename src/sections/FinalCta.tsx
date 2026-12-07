import logoWhite from "../assets/integrito-logo-white.svg";
import SpiralBackground from "../components/SpiralBackground";
import "./FinalCta.css";

/** Closing CTA from the doc (with the first-screen spiral) + site footer (structure after Pangram; links are placeholders). */
const FOOTER = [
  ["Products", ["AI Text Detector", "AI Image Detector", "Plagiarism Checker"]],
  ["Integrations", ["Browser extension", "Google Docs add-on", "LMS integrations", "API"]],
  ["Company", ["About", "Pricing", "Contact", "Blog"]],
] as const;

function FinalCta() {
  return (
    <>
      <section className="final-cta" aria-labelledby="final-cta-title">
        <SpiralBackground variant="finale" />
        <div className="final-cta__inner">
          <h2 id="final-cta-title" className="final-cta__title">
            Always authentic. Always efficient.
          </h2>
          <p className="final-cta__lede">
            Try Integrito now and never question your content's origin!
          </p>
          <button type="button" className="final-cta__btn">Free trial</button>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <img src={logoWhite} alt="integrito" width={148} height={34} />
            <p>AI and originality detection, all in one place.</p>
          </div>
          {FOOTER.map(([title, links]) => (
            <nav key={title} className="site-footer__col" aria-label={title}>
              <p className="site-footer__head">{title}</p>
              <ul>
                {links.map((l) => (
                  <li key={l}><a href="#top">{l}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="site-footer__legal">
          <span>© 2026 Integrito</span>
          <span className="site-footer__legal-links">
            <a href="#top">Privacy policy</a>
            <a href="#top">Terms of use</a>
          </span>
        </div>
      </footer>
    </>
  );
}

export default FinalCta;
