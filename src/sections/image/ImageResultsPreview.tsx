import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import HeatmapImage, { HeatLegend } from "../../components/HeatmapImage";
import InlineCta from "../../components/InlineCta";
import { classifyImage, IMAGE_SAMPLES } from "../../image/imageSamples";
import "../ResultsPreview.css";
import "./ImageResultsPreview.css";

/**
 * Image report preview — same layout as the text ResultsPreview:
 * the analyzed image with its heatmap on the left, the score panel on the right.
 * Samples come from the "Stay safe, check for AI" use cases. Sample data only.
 */
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      const k = Math.min(1, (now - t0) / 800);
      setValue(target * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return value;
}

function ImageResultsPreview() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const [heatOn, setHeatOn] = useState(true);
  const reportRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sample = IMAGE_SAMPLES[active];
  const score = useCountUp(sample.score, seen);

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

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + IMAGE_SAMPLES.length) % IMAGE_SAMPLES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section section--tint results-preview" aria-labelledby="results-preview-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="results-preview-title" className="section__title">
            A report you can actually see
          </h2>
          <p className="section__lede">
            One overall score, and a heatmap that shows where the AI traces are.
            Switch between the samples to see how the report changes.
          </p>
        </header>

        <div className="results-preview__tabs" role="tablist" aria-label="Sample images" onKeyDown={onKey}>
          {IMAGE_SAMPLES.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`irp-tab-${x.id}`}
              aria-selected={i === active}
              aria-controls="irp-panel"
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
          id="irp-panel"
          role="tabpanel"
          aria-labelledby={`irp-tab-${sample.id}`}
          className="results-preview__report card"
        >
          <div className="results-preview__toolbar">
            <span className="results-preview__file">{sample.file}</span>
            <span className="placeholder-note">Sample report</span>
          </div>

          <div className="results-preview__body">
            <div className="image-rp__pane">
              <HeatmapImage
                key={sample.id}
                className="image-rp__image"
                src={sample.src}
                alt={sample.alt}
                blobs={heatOn ? sample.blobs : []}
                reveal={seen ? Math.min(1, score / Math.max(sample.score, 0.01)) : 0}
              />
            </div>

            <aside className="results-preview__side">
              <div className="results-preview__summary" aria-live="polite">
                <p className="results-preview__kicker">AI Detection Result</p>
                <p className="results-preview__big" aria-label={`${sample.score}%`}>
                  {score.toFixed(0)}%
                </p>
                <p className={`results-preview__class${score < sample.score ? " is-pending" : ""}`}>{classifyImage(sample.score)}</p>
                <div className="results-preview__bar" aria-hidden="true">
                  <span style={{ width: `${seen ? sample.score : 0}%` }} />
                </div>
                <p className="results-preview__legend image-rp__legend">
                  <HeatLegend blobs={sample.blobs} />
                </p>
                <p className="results-preview__meta">{sample.meta}</p>
              </div>

              <div className="results-preview__actions image-rp__actions">
                {sample.blobs.length > 0 ? (
                  <button type="button" className="image-rp__toggle" aria-pressed={heatOn} onClick={() => setHeatOn((v) => !v)}>
                    {heatOn ? "Hide heatmap" : "Show heatmap"}
                  </button>
                ) : null}
                <button type="button" className="results-preview__btn">Download PDF</button>
              </div>
            </aside>
          </div>
        </div>
        <InlineCta
          title="See the report for your own image"
          text="Upload a JPG, PNG or WebP up to 10 MB and get the score and heatmap in seconds."
        />
      </div>
    </section>
  );
}

export default ImageResultsPreview;
