import { useCallback, useEffect, useRef, useState } from "react";
import "./Reviews.css";

/**
 * "What people say" — SAMPLE content to show the layout.
 * Replace names, and quotes with real, consented reviews.
 */
const REVIEWS = [
  { name: "Reviewer name", role: "High school teacher", quote: "The highlights give me something concrete to talk about with a student. A single percentage never did that." },
  { name: "Reviewer name", role: "Content lead, agency", quote: "We run every freelance draft through it before publishing. The PDF goes straight into the editor's notes." },
  { name: "Reviewer name", role: "Graduate student", quote: "I check my thesis chapters before submitting. Seeing which lines look generic helps me rewrite them in my own voice." },
  { name: "Reviewer name", role: "HR manager", quote: "Cover letters that read like templates are easy to spot now, and we can still judge each one fairly." },
  { name: "Reviewer name", role: "Newsroom editor", quote: "Fast enough for a daily desk, and the sentence view means we don't accuse a reporter on a hunch." },
];

const initials = (role: string) =>
  role.split(/[\s,]+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function Reviews({ reviews = REVIEWS }: { reviews?: { name: string; role: string; quote: string }[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [progress, setProgress] = useState(0);
  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);
  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);
  const step = (d: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: d * ((card?.clientWidth ?? 320) + 16), behavior: "smooth" });
  };

  return (
      <section className="section reviews" aria-labelledby="reviews-title">
        <div className="section__container">
          <header className="reviews__header">
            <div className="section__header">
              <h2 id="reviews-title" className="section__title">What people say</h2>
              <span className="placeholder-note">Sample reviews</span>
            </div>
            <div className="reviews__nav">
              <button type="button" className="reviews__arrow" aria-label="Previous reviews" disabled={edge.start} onClick={() => step(-1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="reviews__arrow" aria-label="Next reviews" disabled={edge.end} onClick={() => step(1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          </header>

          <ul
            ref={track}
            className="reviews__track"
            tabIndex={0}
            aria-label="Reviews"
            onScroll={sync}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            {reviews.map((r, i) => (
              <li key={i} className="reviews__card card">
                <p className="reviews__stars" aria-label="5 out of 5">★★★★★</p>
                <blockquote className="reviews__quote">“{r.quote}”</blockquote>
                <p className="reviews__who">
                  <span className="reviews__avatar" aria-hidden="true">{initials(r.role)}</span>
                  <span>
                    <b>{r.name}</b>
                    <span>{r.role}</span>
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <div className="reviews__progress" aria-hidden="true">
            <span style={{ left: `${progress * 75}%` }} />
          </div>
        </div>
      </section>

  );
}

export default Reviews;
