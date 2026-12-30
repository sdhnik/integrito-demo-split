import { Fragment, useEffect, useRef, useState } from "react";
import InlineCta from "../components/InlineCta";
import "./ResultsPreview.css";

/**
 * Detection results preview — doc placeholder after Trust.
 * Mirrors the real report: one overall score + classification + bar,
 * and AI-likely sentences highlighted in the text (no per-sentence scores).
 * Interactive: switch between three sample documents; score counts up,
 * highlights fade in. Sample data only (not a real detection).
 */
type Sample = {
  id: string;
  tab: string;
  file: string;
  sentences: [string, boolean][];
};

const SAMPLES: Sample[] = [
  {
    id: "human",
    tab: "Personal essay",
    file: "summer-job-essay.docx",
    sentences: [
      ["My first summer job was at a car wash two streets from our flat, and I hated it for about a week.", false],
      ["The foam got everywhere, my sneakers never dried, and the radio only played one station.", false],
      ["Then Viktor, who ran the place, started letting me talk to customers while he did the waxing.", false],
      ["Ultimately, this experience taught me the importance of communication and adaptability in any professional setting.", true],
      ["I still can't fold a microfiber towel the way he wants, but I asked to come back next summer.", false],
    ],
  },
  {
    id: "mixed",
    tab: "Mixed draft",
    file: "community-garden-essay.docx",
    sentences: [
      ["When I started volunteering at the community garden, I expected to learn about tomatoes, not about people.", false],
      ["The first weeks were mostly weeding, next to Mrs. Okafor, who never stopped talking about her grandchildren.", false],
      ["Community gardens serve as vital hubs that foster social cohesion, promote sustainable practices, and enhance overall well-being.", true],
      ["On Saturdays a retired bus driver shows the kids how to build birdhouses, and most of them come out crooked.", false],
      ["Honestly, I still can't tell a weed from a carrot top half the time.", false],
      ["In conclusion, this transformative experience has profoundly shaped my understanding of community and responsibility.", true],
    ],
  },
  {
    id: "ai",
    tab: "AI-written letter",
    file: "cover-letter.docx",
    sentences: [
      ["I am writing to express my enthusiastic interest in the Marketing Coordinator position at your esteemed organization.", true],
      ["With a proven track record of delivering impactful campaigns, I am confident in my ability to drive meaningful results.", true],
      ["My passion for innovative storytelling, combined with strong analytical skills, positions me as an ideal candidate.", true],
      ["I spent two years running the newsletter for a local bike shop.", false],
      ["I would welcome the opportunity to contribute to your dynamic team and help elevate your brand to new heights.", true],
    ],
  },
];

/* Same thresholds as the detection mock, so score and label never disagree */
const classify = (score: number) =>
  score >= 50 ? "Potentially AI-generated" : "Likely human-written";

const words = (s: Sample) =>
  s.sentences.reduce((n, [t]) => n + t.split(/\s+/).length, 0);

/* Score = share of words in highlighted sentences, so number and marks always agree */
const scoreOf = (s: Sample) => {
  const n = (list: Sample["sentences"]) => list.reduce((a, [t]) => a + t.split(/\s+/).length, 0);
  return Math.round((100 * n(s.sentences.filter(([, ai]) => ai))) / n(s.sentences));
};

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts the score up from 0 each time the sample changes. */
function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reducedMotion()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 700);
      setValue(target * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return value;
}

function ResultsPreview() {
  const [active, setActive] = useState(1);
  const [seen, setSeen] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sample = SAMPLES[active];
  const target = scoreOf(sample);
  const score = useCountUp(target, seen);

  /* Start the reveal when the report first scrolls into view */
  useEffect(() => {
    const el = reportRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + SAMPLES.length) % SAMPLES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  let aiIndex = 0;

  return (
    <section className="section section--tint results-preview" aria-labelledby="results-preview-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="results-preview-title" className="section__title">
            A report you can actually read
          </h2>
          <p className="section__lede">
            One overall score, and the exact sentences behind it highlighted in
            your text. Switch between the samples to see how the report changes.
          </p>
        </header>

        <div className="results-preview__tabs" role="tablist" aria-label="Sample documents" onKeyDown={onKey}>
          {SAMPLES.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`rp-tab-${x.id}`}
              aria-selected={i === active}
              aria-controls="rp-panel"
              tabIndex={i === active ? 0 : -1}
              className="results-preview__tab"
              onClick={() => setActive(i)}
            >
              {x.tab}
            </button>
          ))}
        </div>

        <div
          ref={reportRef}
          id="rp-panel"
          role="tabpanel"
          aria-labelledby={`rp-tab-${sample.id}`}
          className="results-preview__report card"
        >
          <div className="results-preview__toolbar">
            <span className="results-preview__file">{sample.file}</span>
            <span className="placeholder-note">Sample report</span>
          </div>

          <div className="results-preview__body">
            <p key={sample.id} className={`results-preview__doc${seen ? " is-revealed" : ""}`}>
              {sample.sentences.map(([text, ai], i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span
                    className={`results-preview__sentence${ai ? " is-high" : ""}`}
                    style={ai ? ({ "--i": aiIndex++ } as React.CSSProperties) : undefined}
                  >
                    {text}
                  </span>
                </Fragment>
              ))}
            </p>

            <aside className="results-preview__side">
              <div className="results-preview__summary" aria-live="polite">
                <p className="results-preview__kicker">AI Detection Result</p>
                <p className="results-preview__big" aria-label={`${target}%`}>
                  {score.toFixed(0)}%
                </p>
                <p className={`results-preview__class${score < target ? " is-pending" : ""}`}>{classify(target)}</p>
                <div className="results-preview__bar" aria-hidden="true">
                  <span style={{ width: `${seen ? target : 0}%` }} />
                </div>
                <p className="results-preview__legend">
                  <i className="is-high" aria-hidden="true" />
                  Likely AI-generated sentences
                </p>
                <p className="results-preview__meta">{words(sample)} words · 1 page</p>
              </div>

              <div className="results-preview__actions">
                <button type="button" className="results-preview__btn">Download PDF</button>
              </div>
            </aside>
          </div>
        </div>
        <InlineCta
          title="See the report for your own text"
          text="Paste at least 200 words and get the score and highlights in seconds."
        />
      </div>
    </section>
  );
}

export default ResultsPreview;
