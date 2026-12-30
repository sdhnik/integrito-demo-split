import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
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
  const bar = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  /* Thumb width = the share of the cards on screen, like a scrollbar */
  const [thumb, setThumb] = useState(0.25);
  const [dragging, setDragging] = useState(false);
  const grab = useRef(0);
  const settle = useRef(0);
  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
    setProgress(max > 0 ? Math.max(0, Math.min(1, el.scrollLeft / max)) : 0);
    setThumb(Math.min(1, el.clientWidth / el.scrollWidth));
  }, []);
  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);
  useEffect(() => () => window.clearTimeout(settle.current), []);

  /* Dragging the thumb, or pressing anywhere on the bar, moves the cards */
  const moveTo = (clientX: number) => {
    const el = track.current;
    const box = bar.current?.getBoundingClientRect();
    if (!el || !box) return;
    const free = box.width * (1 - thumb);
    if (free <= 0) return;
    const at = Math.max(0, Math.min(1, (clientX - box.left - grab.current) / free));
    el.scrollLeft = at * (el.scrollWidth - el.clientWidth);
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    const box = bar.current?.getBoundingClientRect();
    if (e.button !== 0 || !track.current || !box) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    window.clearTimeout(settle.current);
    /* Snapping is off while dragging, otherwise the cards jump from one to the next */
    track.current.style.scrollSnapType = "none";
    const width = box.width * thumb;
    const inside = e.clientX - box.left - progress * (box.width - width);
    grab.current = inside >= 0 && inside <= width ? inside : width / 2;
    setDragging(true);
    moveTo(e.clientX);
  };
  const onUp = () => {
    const el = track.current;
    if (!dragging || !el) return;
    setDragging(false);
    /* Glide to the nearest card, then hand over to snapping again */
    const pitch = (el.querySelector("li")?.offsetWidth ?? 320) + 16;
    const max = el.scrollWidth - el.clientWidth;
    const nearest = Math.round(el.scrollLeft / pitch) * pitch;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: max - el.scrollLeft < pitch / 2 ? max : nearest, behavior: calm ? "auto" : "smooth" });
    settle.current = window.setTimeout(() => {
      el.style.scrollSnapType = "";
    }, 600);
  };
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
          {/* Mouse and touch only: from the keyboard the arrows and the list itself do the same */}
          <div
            ref={bar}
            className={`reviews__progress${dragging ? " is-dragging" : ""}`}
            aria-hidden="true"
            onPointerDown={onDown}
            onPointerMove={(e) => {
              if (dragging) moveTo(e.clientX);
            }}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <span style={{ width: `${thumb * 100}%`, left: `${progress * (1 - thumb) * 100}%` }} />
          </div>
        </div>
      </section>

  );
}

export default Reviews;
