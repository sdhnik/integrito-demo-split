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

function InlineCta({ title, text, label: ownLabel }: { title: string; text?: string; label?: string }) {
  const page = usePage();
  const label = ownLabel ?? (page === "image" ? "Check your image" : "Check your text");
  return (
    <div className="inline-cta">
      <div className="inline-cta__copy">
        <p className="inline-cta__title">{title}</p>
        {text && <p className="inline-cta__text">{text}</p>}
      </div>
      <button type="button" className="inline-cta__btn" onClick={goToDetector}>
        {label}
      </button>
    </div>
  );
}

export default InlineCta;
