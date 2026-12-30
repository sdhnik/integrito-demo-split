import logoWhite from "../assets/integrito-mark-white.svg";
import { goToDetector } from "../components/InlineCta";
import { ORIGINAL_COPY } from "../copy";
import SpiralBackground from "../components/SpiralBackground";
import { PAGE_HASH, usePage } from "../page";
import "./FinalCta.css";

/** Closing CTA from the doc (with the first-screen spiral) + site footer (structure after Pangram; product links are live, the rest are placeholders). */
const FOOTER = [
  ["Products", ["AI Text Detector", "AI Image Detector"]],
  ["Company", ["About", "Pricing", "Contact", "Blog"]],
] as const;

const PRODUCT_HREF: Record<string, string> = {
  "AI Text Detector": PAGE_HASH.text,
  "AI Image Detector": PAGE_HASH.image,
};

function FinalCta({
  title = "Always authentic. Always efficient.",
  lede = "Try Integrito now and never question your content's origin!",
}: {
  title?: string;
  lede?: string;
}) {
  const page = usePage();
  return (
    <>
      <section className="final-cta" aria-labelledby="final-cta-title">
        <SpiralBackground variant="finale" />
        <div className="final-cta__inner">
          <h2 id="final-cta-title" className="final-cta__title">
            {title}
          </h2>
          <p className="final-cta__lede">
            {lede}
          </p>
          <div className="final-cta__actions">
            <button type="button" className="final-cta__btn" onClick={goToDetector}>
              {page === "image" ? (ORIGINAL_COPY ? "Check an image" : "Check your image") : "Check your text"}
            </button>
            <button type="button" className="final-cta__btn final-cta__btn--ghost">
              Start for free
            </button>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <img src={logoWhite} alt="integrito" width={148} height={30} />
            <p>AI and originality detection, all in one place.</p>
          </div>
          {FOOTER.map(([title, links]) => (
            <nav key={title} className="site-footer__col" aria-label={title}>
              <p className="site-footer__head">{title}</p>
              <ul>
                {links.map((l) => (
                  <li key={l}><a href={PRODUCT_HREF[l] ?? "#top"}>{l}</a></li>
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
