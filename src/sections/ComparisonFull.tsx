import { useEffect, useRef } from "react";
import Tip from "../components/Tip";
import "./ComparisonFull.css";

/**
 * "How it compares" with the original wording and all columns (see copy.ts). Table from the copy doc. Competitor figures are their
 * own published claims, as listed in the doc. Phone: each row becomes a card.
 */
const COLS = [
  "Claimed accuracy",
  "Claimed false positive rate",
  "Price",
  "Languages",
] as const;

/* Functionality from the doc as a check matrix: only what can be compared */
const FEATURES = ["AI text", "AI image", "Similarity"] as const;

/* langs: full list from the doc; tips: full doc wording behind a shortened cell */
type Row = {
  name: string;
  cells: string[];
  langs?: string;
  tips?: (string | undefined)[];
  has: boolean[];
  us?: boolean;
};

const ROWS: Row[] = [
  {
    name: "Integrito",
    us: true,
    cells: ["99.23% recall, sentence", "0% documents, 1.04% sentences", "Free plan · from $11.99/mo", "English, Spanish"],
    tips: [
      "99.23% of sentences correctly classified across the seven most recent LLMs we tested.",
      "0 of 2\u00a0805 human-authored documents wrongly flagged. At sentence level, 1.04%.",
    ],
    has: [true, true, true],
  },
  { name: "Pangram", cells: ["99.98%", "~0.004%", "From $20/mo", "20+"], has: [true, true, false] },
  { name: "Originality.ai", tips: [undefined, undefined, "Free with limited functions; paid packages from $12.95/month"], cells: ["99% (Lite) / 99%+ (Turbo)", "0.5% / 1.5%", "Free plan · from $12.95/mo", "30"], has: [true, false, true] },
  { name: "GPTZero", tips: [undefined, undefined, "Free with limited functions; paid packages from $12.99/month"], cells: ["99%", "<1%", "Free plan · from $12.99/mo", "5"], langs: "English, Spanish, French, German, Portuguese", has: [true, false, true] },
  { name: "Copyleaks", cells: ["99%+", "<0.2%", "From $13.99/mo", "30+"], has: [true, true, true] },
  { name: "Turnitin", tips: [undefined, undefined, "No public price list; access for institutions only"], cells: ["98%", "<1%", "Institutions only", "7"], langs: "English, Spanish, Japanese, Arabic, Turkish, German, Dutch", has: [true, false, true] },
  { name: "Winston AI", tips: [undefined, undefined, "Free with limited functions; paid packages from $5/month"], cells: ["99.98%", "Not stated", "Free plan · from $5/mo", "14"], langs: "English, French, Spanish, German, Portuguese, Dutch, Polish, Italian, Romanian, Indonesian, Tagalog, Russian, Bulgarian, Chinese simplified", has: [true, true, true] },
];

const Check = ({ on }: { on: boolean }) =>
  on ? (
    <svg className="comparison-full__tick" viewBox="0 0 24 24" role="img" aria-label="Yes">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ) : (
    <span className="comparison-full__no" role="img" aria-label="No">–</span>
  );

function ComparisonFull() {
  // The Integrito row sticks right under the sticky head: publish the head's height.
  const table = useRef<HTMLTableElement>(null);
  useEffect(() => {
    const el = table.current;
    const head = el?.tHead;
    if (!el || !head) return;
    const set = () => el.style.setProperty("--cmp-head-h", `${head.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(head);
    return () => ro.disconnect();
  }, []);
  return (
    <section className="section comparison" aria-labelledby="comparison-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="comparison-title" className="section__title">How it compares</h2>
          <p className="section__lede">
            Whether you are looking for a Turnitin alternative or just researching
            the AI content detectors market, you deserve transparency. Here are the
            most popular AI detectors at a glance.
          </p>
        </header>

        <div className="comparison-full__scroll">
          <table ref={table} className="comparison-full__table">
            <thead>
              <tr>
                <th scope="col">Detector</th>
                {COLS.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
                {FEATURES.map((f) => (
                  <th key={f} scope="col" className="comparison-full__feat-head">
                    {f}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.name} className={r.us ? "is-us" : undefined}>
                  <th scope="row">{r.name}</th>
                  {r.cells.map((cell, i) => (
                    <td key={COLS[i]} data-label={COLS[i]}>
                      {i === 3 && r.langs ? (
                        <>
                          <span className="comparison-full__langs-short">
                            <Tip content={r.langs}>{cell}</Tip>
                          </span>
                          <span className="comparison-full__langs-full">{r.langs}</span>
                        </>
                      ) : r.tips?.[i] ? (
                        <Tip content={r.tips[i]}>{cell}</Tip>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                  {FEATURES.map((f, i) => (
                    <td key={f} className="comparison-full__feat" data-label={f}>
                      <Check on={r.has[i]} />
                    </td>
                  ))}
                  {/* Phone only: the features as chips */}
                  <td className="comparison-full__chips" data-label="Functionality">
                    <span>
                      {FEATURES.filter((_, i) => r.has[i]).map((f) => (
                        <i key={f}>{f}</i>
                      ))}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="comparison-full__note">
          Figures are each company's own published claims.
        </p>
      </div>
    </section>
  );
}

export default ComparisonFull;
