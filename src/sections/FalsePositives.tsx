import { Fragment } from "react";
import "./FalsePositives.css";

/**
 * "What about AI detectors' false positives?" — honest numbers from the doc.
 * Visual: one human document, one flagged sentence, verdict stays human.
 */
const TEXT: [string, boolean][] = [
  ["The bus to my grandparents' village leaves once a day, at ten past six.", false],
  ["I spent most of July there, picking apricots and arguing with my cousin about the radio.", false],
  ["My grandmother does not own a recipe book.", false],
  ["Traditions play a vital role in preserving cultural identity.", true],
  ["She measures flour with a chipped blue cup, and when I asked how much sugar goes in, she said \"until it's right\".", false],
  ["I wrote that down anyway.", false],
  ["My first jar of jam did not set, so we poured it over pancakes and called it sauce.", false],
];
const SHARE = (() => {
  const n = (list: typeof TEXT) => list.reduce((a, [t]) => a + t.split(/\s+/).length, 0);
  return Math.round((100 * n(TEXT.filter(([, f]) => f))) / n(TEXT));
})();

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
            sentences out of 2&nbsp;805 human-authored documents we checked. However,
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
          <p className="false-pos__basis">Based on 2&nbsp;805 human-authored documents</p>
        </div>

        <figure className="false-pos__figure">
          <div className="false-pos__doc card" aria-hidden="true">
            <p className="false-pos__text">
              {TEXT.map(([text, flag], i) => (
                <Fragment key={text}>
                  {i > 0 && " "}
                  {flag ? <mark className="mark-ai mark-ai--strong">{text}</mark> : text}
                </Fragment>
              ))}
            </p>
            <div className="false-pos__verdict">
              <p className="false-pos__kicker">AI Detection Result</p>
              <p className="false-pos__class">Likely human-written</p>
              <span className="false-pos__bar">
                <span style={{ width: `${SHARE}%` }} />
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
