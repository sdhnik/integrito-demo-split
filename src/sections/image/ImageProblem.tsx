import "../FalsePositives.css";
import "./ImageProblem.css";

/** "Are AI Images really a problem?" — dark band (same slot and look as False positives on the text page). */
const STATS = [
  ["35m+", "AI images are created daily"],
  ["15b+", "AI images are already online"],
  ["8m+", "deepfake AI images published in a year"],
] as const;

const RISKS = [
  ["Catfishing and identity theft", "AI images make it easy to create a fake identity on dating apps and social media, build phony emotional connections, and scam people into sending money."],
  ["Fake news and opinion manipulation", "Any image can be skilfully fabricated. Learn what is true in one click to stay informed without becoming a victim of fake news."],
  ["AI scams in travel and marketplaces", "A used phone in better condition than in reality. An apartment that looks luxurious only in photos. A view that doesn't exist at all."],
  ["ID fraud", "Fake documents help bypass Know Your Customer checks and get access to bank accounts, crypto exchanges, and other regulated platforms."],
  ["Copyright infringement", "AI can replicate artpieces subject to copyright, hurting human creators and complicating authorship protection."],
  ["Market manipulation", "A single fabricated news flash can move the stock market and crypto exchanges. Before anyone fact-checks, the damage is done."],
] as const;

function ImageProblem() {
  return (
    <section className="section section--band image-problem" data-theme="dark" aria-labelledby="image-problem-title">
      <div className="section__container">
        <header className="image-problem__head">
          <h2 id="image-problem-title" className="section__title">
            Are AI images really a problem?
          </h2>
          <p className="section__lede">
            You might be able to recognize AI in a funny, cartoonish cat video.
            Real AI abuse is by far more sophisticated and carries serious
            consequences. Are you sure the picture you're looking at is legit?
          </p>
        </header>

        <dl className="false-pos__stats image-problem__stats">
          {STATS.map(([value, label], i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className={i === 2 ? "is-accent" : undefined}>{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="image-problem__grid">
          {RISKS.map(([title, body], i) => (
            <li key={title} className="image-problem__item">
              <span className="image-problem__num editorial-numeral" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="image-problem__title">{title}</h3>
              <p className="image-problem__body">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ImageProblem;
