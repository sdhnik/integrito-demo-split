import "./FalsePositives.css";

/**
 * "What about AI detectors' false positives?" — honest numbers from the doc.
 * Visual: one human document, one flagged sentence, verdict stays human.
 */
const LINES = Array.from({ length: 18 }, (_, i) => i);
const FLAGGED = 7;
const WIDTHS = [94, 88, 97, 70, 91, 85, 93, 80, 96, 62, 90, 87, 95, 78, 92, 89, 84, 48];

function FalsePositives() {
  return (
    <section className="section section--band false-pos" data-theme="dark" aria-labelledby="false-pos-title">
      <div className="section__container false-pos__grid">
        <div className="false-pos__copy">
          <h2 id="false-pos-title" className="section__title">
            What about AI detectors' false positives?
          </h2>
          <p className="section__lede">
            Let's talk about something even the best AI checker can't avoid.
            False positives occur when an AI content detector mistakes human
            writing for machine-generated or, vice versa, classifies AI text as
            human-written. It happens when the tool fails to catch model patterns
            or, on the contrary, takes the person's writing style for
            machine-generated.
          </p>
          <p className="section__lede">
            Our AI detector makes this mistake, too. We wrongly flagged 1.04% of
            sentences out of 2.805 human-authored documents we checked. However,
            at the document level, this percentage drops to zero, as with our
            sentence-based approach, one flagged line doesn't condemn the whole
            paper.
          </p>

          <dl className="false-pos__stats">
            <div>
              <dt>Sentences wrongly flagged</dt>
              <dd>1.04%</dd>
            </div>
            <div>
              <dt>Documents wrongly flagged</dt>
              <dd className="is-accent">0%</dd>
            </div>
          </dl>
          <p className="false-pos__basis">Based on 2.805 human-authored documents</p>
        </div>

        <figure className="false-pos__figure">
          <div className="false-pos__doc card" aria-hidden="true">
            {LINES.map((i) => (
              <span
                key={i}
                className={`false-pos__line${i === FLAGGED ? " is-flagged" : ""}`}
                style={{ width: `${WIDTHS[i]}%` }}
              />
            ))}
            <div className="false-pos__verdict">
              <p className="false-pos__kicker">AI Detection Result</p>
              <p className="false-pos__class">Likely human-written</p>
              <span className="false-pos__bar">
                <span style={{ width: "6%" }} />
              </span>
              <p className="false-pos__legend">
                <i />1 sentence highlighted
              </p>
            </div>
          </div>
          <figcaption className="false-pos__caption">
            One flagged line is a question to look at, not a verdict on the whole
            paper.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default FalsePositives;
