import type { ReactNode } from "react";
import FeatureList, { TEXT_FEATURES, type ConvenienceFeature } from "./Convenience";
import "./TrustSection.css";

/**
 * Why trust + convenience in one section: three short cards, each with a real figure or an icon,
 * then the feature list. Figures come from the copy doc.
 */
export type TrustPoint = { value?: string; icon?: ReactNode; title: string; body: string };

const TRUST_POINTS: TrustPoint[] = [
  {
    // text lines, one of them highlighted
    icon: <><path d="M4 6h16" /><rect x="3" y="9.5" width="18" height="5" rx="1.5" /><path d="M4 18h10" /></>,
    title: "One sentence at a time",
    body: "Lines in question are highlighted, so you get a conversation-starter instead of one confusing score.",
  },
  {
    value: "99.23%",
    title: "accuracy",
    body: "The share of sentences our detector classified correctly across the seven most recent LLMs we tested.",
  },
  {
    value: "7",
    title: "AI models tested",
    body: "Trained on the latest models by OpenAI, Google, Anthropic, and xAI. Not only a ChatGPT detector.",
  },
];

type Props = {
  title?: string;
  points?: readonly TrustPoint[];
  /** One quiet line under the cards */
  usage?: ReactNode;
  featuresTitle?: string;
  features?: ConvenienceFeature[];
};

function TrustSection({
  title = "Why you can trust our AI content detector",
  points = TRUST_POINTS,
  usage,
  featuresTitle = "AI detection, but make it convenient",
  features = TEXT_FEATURES,
}: Props) {
  return (
    <section className="section trust-section" aria-labelledby="trust-heading">
      <div className="section__container">
        <header className="section__header">
          <h2 id="trust-heading" className="section__title">{title}</h2>
        </header>

        <ul className="trust-section__cards">
          {points.map((p) => (
            <li key={p.title} className="trust-section__card card">
              <h3 className="trust-section__point">
                {p.value ? (
                  <span className="trust-section__value">{p.value}</span>
                ) : (
                  <span className="trust-section__badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24">{p.icon}</svg>
                  </span>
                )}
                <span className="trust-section__name">{p.title}</span>
              </h3>
              <p className="trust-section__body editorial-lede">{p.body}</p>
            </li>
          ))}
        </ul>
        {usage ? <p className="trust-section__usage">{usage}</p> : null}

        <div className="trust-section__features">
          <h3 className="trust-section__features-title">{featuresTitle}</h3>
          <FeatureList features={features} />
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
