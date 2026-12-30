import { useState } from "react";
import InlineCta, { goToDetector } from "../components/InlineCta";
import "./Pricing.css";

/** "Pricing plans" — SAMPLE prices to show the layout; replace with real plans. */
type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  blurb: string;
  features: string[];
  /** The feature from the list that is not available yet */
  soon?: string;
  cta: string;
  featured?: boolean;
  /** Free plan: the button leads to the check window, no sign-up */
  toDetector?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    blurb: "Try the detector on a few texts.",
    features: ["3 AI checks per month", "Up to 1,000 words per check", "Sentence highlights", "English and Spanish"],
    cta: "Check your text",
    toDetector: true,
  },
  {
    name: "Pro",
    monthly: 14,
    yearly: 10,
    blurb: "For students, writers and editors.",
    features: ["Unlimited AI checks", "Up to 25,000 words per check", "Plagiarism check in the same report", "PDF reports"],
    soon: "Plagiarism check in the same report",
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Team",
    monthly: 39,
    yearly: 29,
    blurb: "For schools, newsrooms and agencies.",
    features: ["Everything in Pro", "5 seats included"],
    cta: "Start free trial",
  },
];

function Pricing({ plans = PLANS }: { plans?: Plan[] }) {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="section pricing" aria-labelledby="pricing-title">
      <div className="section__container">
        <header className="pricing__header">
          <div className="section__header">
            <h2 id="pricing-title" className="section__title">Pricing plans</h2>
            <span className="placeholder-note">Sample prices</span>
          </div>
          <div className="pricing__toggle" role="group" aria-label="Billing period">
            <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly <span className="pricing__save">−25%</span>
            </button>
          </div>
        </header>

        <ul className="pricing__grid">
          {plans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <li key={p.name} className={`pricing__card card${p.featured ? " is-featured" : ""}`}>
                {p.featured && <span className="pricing__badge">Most popular</span>}
                <h3 className="pricing__name">{p.name}</h3>
                <p className="pricing__blurb">{p.blurb}</p>
                <p className="pricing__price">
                  <span className="pricing__amount">${price}</span>
                  <span className="pricing__per">
                    {price === 0 ? "forever" : yearly ? "/ month, billed yearly" : "/ month"}
                  </span>
                </p>
                <button type="button" className="pricing__cta" onClick={p.toDetector ? goToDetector : undefined}>{p.cta}</button>
                <ul className="pricing__features">
                  {p.features.map((f) => (
                    <li key={f}>
                      <span>
                        {f}
                        {p.soon === f && <> <span className="soon-label soon-label--small">Soon</span></>}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <InlineCta
          title="Not sure which plan fits?"
          text="Run a free check first. No sign-up needed."
        />
      </div>
    </section>
  );
}

export default Pricing;
