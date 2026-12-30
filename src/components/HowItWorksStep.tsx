import type { ReactNode } from "react";
import "./HowItWorksStep.css";

type HowItWorksStepProps = {
  /** Optional step index, e.g. "01" */
  number?: string;
  heading: string;
  description: string;
  /** Optional id for the heading (section aria-labelledby). */
  headingId?: string;
  /** Still of the check window; shown where the scroll demo is off (tablet, phone). */
  shot?: ReactNode;
};

/**
 * Reusable How It Works editorial step (Reference 01).
 * Number is decorative when provided; heading carries the accessible name.
 */
function HowItWorksStep({
  number,
  heading,
  description,
  headingId,
  shot,
}: HowItWorksStepProps) {
  return (
    <div className="how-it-works-step">
      {number != null && number !== "" ? (
        <span
          className="how-it-works-step__number editorial-numeral"
          aria-hidden="true"
        >
          {number}
        </span>
      ) : null}
      <div className="how-it-works-step__copy">
        <h3 id={headingId} className="how-it-works-step__heading">
          {heading}
        </h3>
        <p className="how-it-works-step__description editorial-lede">
          {description}
        </p>
        {shot ? <div className="how-it-works-step__shot">{shot}</div> : null}
      </div>
    </div>
  );
}

export default HowItWorksStep;
