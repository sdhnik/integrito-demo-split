import type { ReactNode } from "react";
import { ORIGINAL_COPY } from "../copy";
import ComparisonFull from "./ComparisonFull";
import "./Comparison.css";

/**
 * "How it compares" — what the reader gets with Integrito on the left, the market on the right.
 * Competitor figures are their own published claims from the copy doc; nothing here is new data.
 * Price, languages and accuracy columns are left out until Integrito has its own final values.
 */
const FEATURES = ["AI text", "AI image", "Similarity"] as const;

type Row = { name: string; wrong: ReactNode; has: [boolean, boolean, boolean]; us?: boolean };

const ROWS: Row[] = [
  { name: "Integrito", us: true, wrong: <><span><b>0%</b> documents</span> <span><b>1.04%</b> sentences</span></>, has: [true, true, true] },
  { name: "Pangram", wrong: "~0.004%", has: [true, true, false] },
  { name: "Originality.ai", wrong: "0.5% / 1.5%", has: [true, false, true] },
  { name: "GPTZero", wrong: "<1%", has: [true, false, true] },
  { name: "Copyleaks", wrong: "<0.2%", has: [true, true, true] },
  { name: "Turnitin", wrong: "<1%", has: [true, false, true] },
  { name: "Winston AI", wrong: "Not stated", has: [true, true, true] },
];

const STRENGTHS = {
  text: [
    ["Every sentence checked on its own", "You see the exact lines behind the score."],
    ["0 of 2\u00a0805 human documents flagged", "One questionable line doesn't condemn the whole paper."],
    ["First check without sign-up", "Paste a text and look at the report before you decide."],
    ["PDF report", "Download the result and share it."],
  ],
  image: [
    ["Heatmap on the picture itself", "You see the exact areas behind the score."],
    ["Photoshop edits are flagged too", "A retouched detail is marked where the edit is."],
    ["First check without sign-up", "Upload an image and look at the report before you decide."],
    ["PDF report", "Download the result and share it."],
  ],
} as const;

const Check = ({ on }: { on: boolean }) =>
  on ? (
    <svg className="comparison__tick" viewBox="0 0 24 24" role="img" aria-label="Yes">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ) : (
    <span className="comparison__no" role="img" aria-label="No">–</span>
  );

function Comparison({ kind = "text" }: { kind?: "text" | "image" }) {
  if (ORIGINAL_COPY) return <ComparisonFull />;
  return (
    <section className="section comparison" aria-labelledby="comparison-title">
      <div className="section__container comparison__grid">
        <div>
          <h2 id="comparison-title" className="section__title">How it compares</h2>
          <p className="section__lede comparison__lede">
            Whether you are looking for a Turnitin alternative or just researching
            the AI content detectors market, you deserve transparency.
          </p>
          <ul className="comparison__strengths">
            {STRENGTHS[kind].map(([title, body]) => (
              <li key={title}>
                <Check on />
                <span>
                  <b>{title}</b>
                  {body}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="comparison__frame card">
            <table className="comparison__table">
              <thead>
                <tr>
                  <th scope="col">Detector</th>
                  <th scope="col">Human texts wrongly flagged</th>
                  {FEATURES.map((f) => (
                    <th key={f} scope="col" className="comparison__feat">{f}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.name} className={r.us ? "is-us" : undefined}>
                    <th scope="row">{r.name}</th>
                    <td>{r.wrong}</td>
                    {FEATURES.map((f, i) => (
                      <td key={f} className="comparison__feat"><Check on={r.has[i]} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="comparison__note">Figures are each company's own published claims. Integrito: tested on 2&nbsp;805 human-authored documents.</p>
        </div>
      </div>
    </section>
  );
}

export default Comparison;
