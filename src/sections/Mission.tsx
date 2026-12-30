import { Fragment, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./Mission.css";

/** "Our AI detector, your mission" — 4 audiences as tabs (Pangram industries pattern). */
export type Audience = {
  id: string;
  tab: string;
  body: string;
  doc: string;
  /** A short passage from that audience's world: [sentence, flagged] */
  lines: readonly (readonly [string, boolean])[];
  /** Replaces the schematic document when given (image page) */
  visual?: ReactNode;
};

const AUDIENCES: Audience[] = [
  {
    id: "creators",
    tab: "Content creators & marketers",
    body: "Guarantee SEO content quality, avoid AI detection penalties, and ensure good ranking so your message reaches your target audience.",
    doc: "Blog post",
    lines: [
      ["We tested the new grinder for three weeks in our own kitchen.", false],
      ["In today's fast-paced world, choosing the right coffee grinder has never been more important.", true],
      ["The burrs clogged twice, both times with oily beans.", false],
    ],
  },
  {
    id: "education",
    tab: "Students & educators",
    body: "Check AI before submitting your work as a student and automate the detection routine as a teacher to protect academic integrity and promote honest work.",
    doc: "Essay",
    lines: [
      ["My grandfather kept a ration card from 1947 in his wallet.", false],
      ["The post-war era represents a pivotal chapter that profoundly reshaped European society.", true],
      ["He never told us why he kept it.", false],
    ],
  },
  {
    id: "newsrooms",
    tab: "Newsrooms & editors",
    body: "High-quality journalism requires fact-checking and content originality. AI detection ensures both, protecting the media's reputation and preventing fake news risks.",
    doc: "News article",
    lines: [
      ["The council voted 7 to 4 on Tuesday to close the Elm Street bridge.", false],
      ["This decision underscores the growing importance of sustainable urban infrastructure.", true],
      ["Repairs are expected to start in March.", false],
    ],
  },
  {
    id: "hr",
    tab: "HR & recruitment",
    body: "Authenticity matters the most when it comes to people. AI detector will streamline your workflow, helping to filter out applications and ensure transparency at every step.",
    doc: "Cover letter",
    lines: [
      ["I ran the front desk of a dental clinic for two years.", false],
      ["I am a highly motivated professional with a proven track record of excellence.", true],
      ["I excel at leveraging synergies across cross-functional teams.", true],
      ["I also fixed the printer, which nobody else could.", false],
    ],
  },
];

const flaggedLabel = (lines: Audience["lines"]) => {
  const n = lines.filter(([, flag]) => flag).length;
  return `${n} ${n === 1 ? "sentence" : "sentences"} flagged`;
};

function Mission({
  title = "Our AI detector, your mission",
  audiences = AUDIENCES,
}: {
  title?: string;
  audiences?: Audience[];
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const a = audiences[active];

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + audiences.length) % audiences.length;
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <section className="section mission" aria-labelledby="mission-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="mission-title" className="section__title">
            {title}
          </h2>
        </header>

        <div className={audiences.length > 5 ? "mission__side" : undefined}>
        <div className="mission__tabs" role="tablist" aria-label="Audiences" onKeyDown={onKey}>
          {audiences.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => (tabs.current[i] = el)}
              id={`mission-tab-${x.id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`mission-panel-${x.id}`}
              tabIndex={i === active ? 0 : -1}
              className="mission__tab"
              onClick={() => setActive(i)}
            >
              {x.tab}
            </button>
          ))}
        </div>

        <div
          key={a.id}
          id={`mission-panel-${a.id}`}
          role="tabpanel"
          aria-labelledby={`mission-tab-${a.id}`}
          className="mission__panel"
        >
          <div className="mission__copy">
            <h3 className="mission__heading">{a.tab}</h3>
            <p className="mission__body editorial-lede">{a.body}</p>
          </div>

          {a.visual ?? (
          <div className="mission__doc card" aria-hidden="true">
            <div className="mission__doc-head">
              <span>{a.doc}</span>
              <span className="mission__doc-flag">{flaggedLabel(a.lines)}</span>
            </div>
            <p className="mission__text">
              {a.lines.map(([text, flag], i) => (
                <Fragment key={text}>
                  {i > 0 && " "}
                  {flag ? <mark className="mark-ai mark-ai--strong">{text}</mark> : text}
                </Fragment>
              ))}
            </p>
          </div>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}

export default Mission;
