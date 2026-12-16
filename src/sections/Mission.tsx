import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import "./Mission.css";

/** "Our AI detector, your mission" — 4 audiences as tabs (Pangram industries pattern). */
export type Audience = {
  id: string;
  tab: string;
  body: string;
  doc: string;
  lines: readonly number[];
  /** Replaces the schematic document when given (image page) */
  visual?: ReactNode;
};

const AUDIENCES: Audience[] = [
  {
    id: "creators",
    tab: "Content creators & marketers",
    body: "Guarantee SEO content quality, avoid AI detection penalties, and ensure good ranking so your message reaches your target audience.",
    doc: "Blog post",
    lines: [1, 0, 0, 0, 1, 0, 0],
  },
  {
    id: "education",
    tab: "Students & educators",
    body: "Check AI before submitting your work as a student and automate the detection routine as a teacher to protect academic integrity and promote honest work.",
    doc: "Essay",
    lines: [0, 0, 1, 0, 0, 0, 0],
  },
  {
    id: "newsrooms",
    tab: "Newsrooms & editors",
    body: "High-quality journalism requires fact-checking and content originality. AI detection ensures both, protecting the media's reputation and preventing fake news risks.",
    doc: "News article",
    lines: [0, 0, 0, 0, 0, 1, 0],
  },
  {
    id: "hr",
    tab: "HR & recruitment",
    body: "Authenticity matters the most when it comes to people. AI detector will streamline your workflow, helping to filter out applications and ensure transparency at every step.",
    doc: "Cover letter",
    lines: [0, 1, 1, 0, 0, 0, 0],
  },
];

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
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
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

        <div className={`mission__tabs${audiences.length > 5 ? " mission__tabs--grid" : ""}`} role="tablist" aria-label="Audiences" onKeyDown={onKey}>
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
              <span className="mission__doc-flag">
                {a.lines.filter(Boolean).length} flagged
              </span>
            </div>
            {a.lines.map((flag, i) => (
              <span
                key={i}
                className={`mission__line${flag ? " is-flagged" : ""}`}
                style={{ width: `${[96, 88, 92, 74, 90, 84, 52][i]}%` }}
              />
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Mission;
