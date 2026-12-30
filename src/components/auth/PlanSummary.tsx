import { useId, useState } from "react";
import { PLANS, planMax, yearlySaving, type PaidPlanId } from "../../data/plans";
import type { PlanChoice } from "../../page";
import { formatNumber } from "../../utils/textMetrics";
import { planTerms } from "./planTerms";

const ICONS = {
  text: <path d="M4 5h12M4 9h12M4 13h7" />,
  similarity: (
    <>
      <rect x="3" y="3" width="9.5" height="9.5" rx="2" />
      <rect x="7.5" y="7.5" width="9.5" height="9.5" rx="2" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="m3.5 14 4-4 3 3 2.5-2.5 4 3.5" />
      <circle cx="13" cy="7.5" r="1" />
    </>
  ),
};

/** The chosen plan, as the right part of the card. With `onChange` the plan and the billing period can still be changed here. */
function PlanSummary({ choice, onChange }: { choice: PlanChoice; onChange?: (choice: PlanChoice) => void }) {
  const { plan, perMonth, due, billing, renews } = planTerms(choice);
  const max = planMax(plan);
  /* Phones and tablets: the choice folds into one line, so the form stays close */
  const [open, setOpen] = useState(false);
  const bodyId = useId();
  const covers = [
    [ICONS.text, formatNumber(max.aiWords), "words of AI text"],
    [ICONS.similarity, formatNumber(max.similarityWords), "words of similarity"],
    [ICONS.image, String(max.images), "images"],
  ] as const;

  return (
    <section className={`auth-plan${onChange ? " auth-plan--foldable" : ""}${open ? " is-open" : ""}`} aria-label="Your plan">
      {onChange && (
        <button type="button" className="auth-plan__fold" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen(!open)}>
          <strong>{plan.name}, {choice.yearly ? "yearly" : "monthly"}</strong>
          <span>{due} today</span>
          <span className="auth-plan__change">{open ? "Done" : "Change"}</span>
        </button>
      )}
      <div id={bodyId} className="auth-plan__body">
        {onChange ? (
          <>
            <h2>Your plan</h2>
            <div>
              <div className="auth-plan__options" role="radiogroup" aria-label="Plan">
                {PLANS.filter((p) => p.id !== "free").map((p) => (
                  <label key={p.id} className="auth-plan__option">
                    <input
                      type="radio"
                      name="plan"
                      checked={p.id === choice.plan}
                      onChange={() => onChange({ ...choice, plan: p.id as PaidPlanId })}
                    />
                    <span><strong>{p.name}</strong>{p.credits} credits a month</span>
                    <span><strong>${choice.yearly ? p.yearly : p.monthly}</strong>per month</span>
                  </label>
                ))}
              </div>
              <label className="auth-check auth-plan__yearly">
                <input
                  type="checkbox"
                  checked={choice.yearly}
                  onChange={(e) => onChange({ ...choice, yearly: e.target.checked })}
                />
                <span>Pay yearly and save ${yearlySaving(plan)}</span>
              </label>
            </div>
          </>
        ) : (
          <>
            <div className="auth-plan__head">
              <h2>{plan.name}</h2>
              <span className="auth-plan__credits">{plan.credits} credits a month</span>
            </div>
            <p className="auth-plan__price">
              <span className="auth-plan__amount">{perMonth}</span>
              <span>per month<br />{billing}</span>
            </p>
          </>
        )}
        <ul className="auth-plan__covers">
          {covers.map(([icon, amount, label]) => (
            <li key={label}>
              <span className="auth-plan__icon">
                <svg viewBox="0 0 20 20" aria-hidden="true">{icon}</svg>
              </span>
              <span><strong>{amount}</strong> {label}</span>
            </li>
          ))}
        </ul>
        <div className="auth-plan__due">
          <p><span>Due today</span><span>{due}</span></p>
          <p>Renews on {renews} for {due}. Cancel any time.</p>
        </div>
      </div>
    </section>
  );
}

export default PlanSummary;
