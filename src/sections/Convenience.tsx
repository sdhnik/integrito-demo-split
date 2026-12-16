import { useState, type ReactNode } from "react";
import "./Convenience.css";

/**
 * "AI detection, but make it convenient" — 5 features.
 * Desktop: list left, visual right that follows the selected feature.
 * Phone/tablet: accordion, visual sits inside the open item.
 */

function VisualScan() {
  return (
    <div className="conv-vis conv-vis--scan">
      <div className="conv-vis__head">
        <span>Report.pdf</span>
        <span className="conv-vis__chip">Ready</span>
      </div>
      <p className="conv-vis__text">
        The study looked at forty classrooms over two terms.{" "}
        <mark className="mark-ai mark-ai--strong">
          These findings underscore the pivotal role of adaptive pedagogy in
          fostering learner engagement.
        </mark>{" "}
        Teachers kept their own notes.{" "}
        <mark className="mark-ai mark-ai--strong">
          Moreover, this highlights a broader shift in modern education.
        </mark>
      </p>
      <div className="conv-vis__row">
        <span className="conv-vis__btn">Download PDF</span>
      </div>
    </div>
  );
}

const MODELS = [
  ["OpenAI", "GPT models"],
  ["Google", "Gemini"],
  ["Anthropic", "Claude"],
  ["xAI", "Grok"],
];

function VisualModels() {
  return (
    <ul className="conv-vis conv-vis--models">
      {MODELS.map(([vendor, model]) => (
        <li key={vendor}>
          <span className="conv-vis__dot" aria-hidden="true" />
          <span className="conv-vis__model">{model}</span>
          <span className="conv-vis__vendor">{vendor}</span>
          <span className="conv-vis__check" aria-label="Detected">✓</span>
        </li>
      ))}
    </ul>
  );
}

function VisualPlagiarism() {
  return (
    <div className="conv-vis conv-vis--plag">
      <p className="conv-vis__text">
        <mark className="mark-match">
          Photosynthesis is the process by which green plants use sunlight to
          synthesize foods from carbon dioxide and water.
        </mark>{" "}
        In my experiment I kept two pots on the windowsill.{" "}
        <mark className="mark-ai mark-ai--strong">
          This underscores the intricate interplay between light and growth.
        </mark>
      </p>
      <ul className="conv-vis__legend">
        <li><i className="is-match" />Matching source · encyclopedia entry</li>
        <li><i className="is-ai" />Likely AI-generated</li>
      </ul>
    </div>
  );
}

function VisualParaphrase() {
  return (
    <div className="conv-vis conv-vis--para">
      <p className="conv-vis__label">Source</p>
      <p className="conv-vis__text">
        Remote work <b>increases</b> employee <b>productivity</b> and{" "}
        <b>reduces</b> overhead costs.
      </p>
      <p className="conv-vis__label">Submitted</p>
      <p className="conv-vis__text">
        Working remotely <b>boosts</b> staff <b>output</b> while <b>cutting</b>{" "}
        operating expenses.
      </p>
      <p className="conv-vis__verdict">
        <span className="conv-vis__chip">Paraphrase detected</span>
        3 synonym swaps · structure reordered
      </p>
    </div>
  );
}

function VisualLanguages() {
  return (
    <div className="conv-vis conv-vis--lang">
      <div>
        <p className="conv-vis__big">2</p>
        <p className="conv-vis__label">languages for AI detection</p>
        <p className="conv-vis__langs">
          <span>English</span>
          <span>Spanish</span>
        </p>
      </div>
      <div>
        <p className="conv-vis__big">15</p>
        <p className="conv-vis__label">languages for similarity checks</p>
      </div>
    </div>
  );
}

export type ConvenienceFeature = { title: string; body: string; visual: ReactNode };

const FEATURES: ConvenienceFeature[] = [
  {
    title: "Real-time AI scanning",
    body: "Highlighted sentences with potential AI traces, a probability score you interpret according to your task, all in one report you can download and share as a PDF.",
    visual: <VisualScan />,
  },
  {
    title: "Multi-model detection",
    body: "Not only a ChatGPT detector! Our tool is trained and tested to recognize the most recent models by Google, Anthropic, OpenAI, and xAI, making it efficient regardless of whether you need a GPT detector, Gemini, or Claude Sonnet detection.",
    visual: <VisualModels />,
  },
  {
    title: "Plagiarism checker integration",
    body: "Content authenticity goes beyond AI detection. Text of human authorship but copied without crediting the source entails the same repercussions as AI cheating. Check for content origin in one click and get matching text flagged in the same report as AI writing detector results to make your workflow safe and efficient.",
    visual: <VisualPlagiarism />,
  },
  {
    title: "Paraphrased content recognition",
    body: "Attempts to bypass AI detectors and plagiarism checkers include paraphrasing and using tools to humanize AI text. Our similarity and AI detection algorithm goes beyond verbatim matches, catching changes in sentence structure, synonymizing, and other tricks used to conceal cheating. Comprehensive analysis helps to prevent AI plagiarism too, as AI models often use copyrighted information and aren't always accurate with the sources.",
    visual: <VisualParaphrase />,
  },
  {
    title: "Multilingual support",
    body: "We work with 15 languages for similarity checks and provide AI detection for content in English and Spanish. Historically, AI content detectors are known to be less accurate when it comes to non-native speakers, as their writing style and word choice tend to be more limited, resembling AI patterns. In this case, our sentence-by-sentence approach helps to avoid biases and promote fair treatment, as one can see the content in question instead of a general accusing score.",
    visual: <VisualLanguages />,
  },
];

function Convenience({
  title = "AI detection, but make it convenient",
  features = FEATURES,
}: {
  title?: string;
  features?: ConvenienceFeature[];
}) {
  const [active, setActive] = useState(0);

  return (
    <section className="section convenience" aria-labelledby="convenience-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="convenience-title" className="section__title">
            {title}
          </h2>
        </header>

        <div className="convenience__grid">
          <ol className="convenience__list">
            {features.map((f, i) => {
              const open = i === active;
              return (
                <li key={f.title} className={`convenience__item${open ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="convenience__trigger"
                    aria-expanded={open}
                    aria-controls={`conv-panel-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="convenience__num editorial-numeral">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="convenience__title">{f.title}</span>
                  </button>
                  <div id={`conv-panel-${i}`} className="convenience__panel" hidden={!open}>
                    <p className="convenience__body editorial-lede">{f.body}</p>
                    <div className="convenience__inline-visual">{f.visual}</div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="convenience__stage" aria-hidden="true">
            <div key={active} className="convenience__stage-inner">
              {features[active].visual}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Convenience;
