import { useState } from "react";
import { ORIGINAL_COPY } from "../copy";
import { formatNumber, WORDS_PER_CREDIT } from "../utils/textMetrics";
import { PAGE_HASH } from "../page";
import InlineCta from "../components/InlineCta";
import "./Pricing.css";

type Kind = "text" | "image";

/** Plans, prices and credits from the functional requirements, words per check from the product. Yearly is billed upfront with 20% off. */
type Plan = {
  name: string;
  monthly: number;
  yearly: number;
  /** What a yearly plan costs in one payment */
  billed?: number;
  blurb: Record<Kind, string>;
  credits: number;
  wordsPerCheck: number;
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    blurb: { text: "Try the detector on a few texts.", image: "Try the detector on a few images." },
    credits: 15,
    wordsPerCheck: 1375,
    cta: "Start for free",
  },
  {
    name: "Starter",
    monthly: 11.99,
    yearly: 9.59,
    billed: 115,
    blurb: { text: "For students, writers and editors.", image: "For journalists, sellers and creators." },
    credits: 250,
    wordsPerCheck: 55000,
    cta: "Get Starter",
  },
  {
    name: "Pro",
    monthly: 29.99,
    yearly: 23.99,
    billed: 288,
    blurb: { text: "For those who check every day.", image: "For those who check every day." },
    credits: 750,
    wordsPerCheck: 55000,
    cta: "Get Pro",
    featured: true,
  },
];

/** The most a plan covers if all credits go to one type of check: AI text 1 credit per 250 words, similarity 2, image 3. */
function covers({ credits, wordsPerCheck }: Plan, kind: Kind): string[] {
  const text = `Up to ${formatNumber(credits * WORDS_PER_CREDIT)} words of AI text`;
  const similarity = `Up to ${formatNumber(Math.floor(credits / 2) * WORDS_PER_CREDIT)} words of similarity`;
  const image = `Up to ${Math.floor(credits / 3)} images`;
  const limit = `${formatNumber(wordsPerCheck)} words per text check`;
  return kind === "image" ? [image, text, similarity, limit] : [text, similarity, image, limit];
}

function Pricing({ kind = "text" }: { kind?: Kind }) {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="section pricing" aria-labelledby="pricing-title">
      <div className="section__container">
        <header className="pricing__header">
          <div className="section__header">
            <h2 id="pricing-title" className="section__title">Pricing plans</h2>
          </div>
          <div className="pricing__toggle" role="group" aria-label="Billing period">
            <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly <span className="pricing__save">−20%</span>
            </button>
          </div>
        </header>

        <ul className="pricing__grid">
          {PLANS.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <li key={p.name} className={`pricing__card card${p.featured ? " is-featured" : ""}`}>
                {p.featured && <span className="pricing__badge">Most credits</span>}
                <h3 className="pricing__name">{p.name}</h3>
                <p className="pricing__blurb">{p.blurb[kind]}</p>
                <p className="pricing__price">
                  <span className="pricing__amount">${price}</span>
                  <span className="pricing__per">
                    {price === 0 ? "forever" : yearly ? `/ month, $${p.billed} billed yearly` : "/ month"}
                  </span>
                </p>
                {p.monthly === 0 ? (
                  <a className="pricing__cta" href={PAGE_HASH.signup}>{p.cta}</a>
                ) : (
                  <button type="button" className="pricing__cta">{p.cta}</button>
                )}
                <p className="pricing__credits">{p.credits} credits every month</p>
                <ul className="pricing__features">
                  {covers(p, kind).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <p className="pricing__note">
          Every plan includes AI text, AI image and similarity checks. “Up to” is the most you get if all
          credits go to one type of check. AI text takes 1 credit for every 250 words,
          similarity 2 credits for every 250 words, an image 3 credits. Unused credits do not carry over.
        </p>
        <InlineCta
          title="Not sure which plan fits?"
          text={ORIGINAL_COPY ? "Run a free check first. No sign-up needed." : "Run a free check first. You get 10 credits without sign-up."}
          label={ORIGINAL_COPY ? "Try it free" : undefined}
        />
      </div>
    </section>
  );
}

export default Pricing;
