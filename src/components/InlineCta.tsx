import { usePage } from "../page";
import "./InlineCta.css";

/** Mid-page nudge back to the detector in the hero. */
export function goToDetector() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.setTimeout(() => {
    document
      .querySelector<HTMLElement>(".detector-composer textarea, [data-detector-focus]")
      ?.focus({ preventScroll: true });
  }, 600);
}

function InlineCta({ title, text, label }: { title: string; text?: string; label?: string }) {
  const page = usePage();
  label ??= page === "image" ? "Check your image" : "Check your text";
  return (
    <div className="inline-cta">
      <div className="inline-cta__copy">
        <p className="inline-cta__title">{title}</p>
        {text && <p className="inline-cta__text">{text}</p>}
      </div>
      <button type="button" className="inline-cta__btn" onClick={goToDetector}>
        {label}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
      </button>
    </div>
  );
}

export default InlineCta;
