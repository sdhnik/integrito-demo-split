import { useCallback, useEffect, useId, useRef, useState, type DragEvent } from "react";
import {
  ACCEPT_ATTR,
  ACCEPTED_TYPES,
  FORMATS_LABEL,
  IMAGE_SAMPLES,
  MAX_BYTES,
  MAX_MB,
  classifyImage,
  formatBytes,
  mockImageResult,
  type HeatBlob,
} from "../image/imageSamples";
import type { DemoStep } from "../demo/demoExperience";
import HeatmapImage, { HeatLegend } from "./HeatmapImage";
import { ORIGINAL_COPY } from "../copy";
import "./DetectorComposer.css";
import "./ImageComposer.css";

type Phase = "idle" | "ready" | "processing" | "result" | "error";

type Picked = {
  src: string;
  name: string;
  size: string;
  alt: string;
  /** Result to show once the mock analysis finishes */
  score: number;
  blobs: HeatBlob[];
  objectUrl?: boolean;
  fit: "cover" | "contain";
};

const PROCESS_MS = 1800;
const REVEAL_MS = 900;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReveal(run: boolean) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!run) {
      setP(0);
      return;
    }
    if (reducedMotion()) {
      setP(1);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / REVEAL_MS);
      setP(1 - (1 - k) ** 3);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return p;
}

const DEMO = IMAGE_SAMPLES[0];
const DEMO_PICK: Picked = {
  src: DEMO.src,
  name: DEMO.file,
  size: DEMO.meta.split(" · ").pop() ?? "",
  alt: DEMO.alt,
  score: DEMO.score,
  blobs: DEMO.blobs,
  fit: "cover",
};

/**
 * Image check window — same card, label, toolbar and result header as the text composer.
 * Upload: drag & drop, file picker or paste (Ctrl/⌘+V). One image, JPG / PNG / WebP, up to 10 MB.
 * Prototype only: the result is a deterministic mock, never a live detection.
 * On desktop, while the user has no image, How It Works steps 1–3 play a sample check.
 */
function ImageComposer({ demoStep = null }: { demoStep?: DemoStep }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [picked, setPicked] = useState<Picked | null>(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [heatOn, setHeatOn] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const fieldId = useId();

  /* Scroll demo only while the user has not started their own check */
  const demoActive = phase === "idle" && demoStep !== null;
  const view: Phase = demoActive ? (demoStep === 1 ? "ready" : demoStep === 2 ? "processing" : "result") : phase;
  const shown = demoActive ? DEMO_PICK : picked;
  const reveal = useReveal(view === "result");

  const release = useCallback((p: Picked | null) => {
    if (p?.objectUrl) URL.revokeObjectURL(p.src);
  }, []);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
  }, []);

  const reset = () => {
    window.clearTimeout(timer.current);
    release(picked);
    setPicked(null);
    setPhase("idle");
    setError("");
  };

  const accept = (file: File) => {
    window.clearTimeout(timer.current);
    const okType = ACCEPTED_TYPES.includes(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name);
    if (!okType) {
      setError(`This file type isn't supported. Upload a JPG, PNG or WebP image.`);
      setPhase("error");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError(`This image is ${formatBytes(file.size)}. The limit is ${MAX_MB} MB per image.`);
      setPhase("error");
      return;
    }
    release(picked);
    const r = mockImageResult(file);
    setPicked({
      src: URL.createObjectURL(file),
      name: file.name,
      size: formatBytes(file.size),
      alt: `Uploaded image ${file.name}`,
      score: r.score,
      blobs: r.blobs,
      objectUrl: true,
      fit: "contain",
    });
    setError("");
    setHeatOn(true);
    setPhase("ready");
  };

  const pickSample = (i: number) => {
    const s = IMAGE_SAMPLES[i];
    window.clearTimeout(timer.current);
    release(picked);
    setPicked({
      src: s.src,
      name: s.file,
      size: s.meta.split(" · ").pop() ?? "",
      alt: s.alt,
      score: s.score,
      blobs: s.blobs,
      fit: "cover",
    });
    setError("");
    setHeatOn(true);
    setPhase("ready");
  };

  const detect = () => {
    if (!picked) return;
    setPhase("processing");
    timer.current = window.setTimeout(() => setPhase("result"), reducedMotion() ? 300 : PROCESS_MS);
  };

  /* Paste an image anywhere on the page while the window is on screen */
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
      if (!file || phase === "processing") return;
      const r = rootRef.current?.getBoundingClientRect();
      if (r && (r.bottom < 0 || r.top > window.innerHeight)) return;
      e.preventDefault();
      accept(file);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  });

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (phase === "processing") return;
    const file = e.dataTransfer.files?.[0];
    if (file) accept(file);
  };

  const openPicker = () => inputRef.current?.click();
  const score = shown ? shown.score * reveal : 0;
  const isDemo = demoActive;

  const status = isDemo
    ? view === "result"
      ? "Predefined sample result · Not a live detection"
      : view === "processing"
        ? "Preview only · No live analysis"
        : "Sample image for demonstration. Upload your own to check it."
    : view === "result"
      ? "Preview result · No live AI analysis"
      : view === "processing"
        ? "Simulating analysis · No live AI analysis"
        : view === "error"
          ? "Nothing was uploaded."
          : view === "ready"
            ? ORIGINAL_COPY
              ? "Your image stays in your browser in this preview."
              : "Your image stays confidential and is never published."
            : ORIGINAL_COPY
              ? "Your images stay in your browser in this preview."
              : "Your images stay confidential and are never published.";

  return (
    <section
      ref={rootRef}
      className={`detector-composer image-composer is-${view}${isDemo ? " is-demo" : ""}${dragOver ? " is-dragover" : ""}`}
      aria-label="Check an image for AI"
      data-image-detector
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(false);
      }}
      onDrop={onDrop}
    >
      <div className="detector-composer__label-row">
        <p className="detector-composer__label detector-composer__helper">
          {isDemo ? (
            <span className="detector-composer__demo-meta" role="note">Demonstration</span>
          ) : (
            <label htmlFor={fieldId}>Every image has a story. Check its origin.</label>
          )}
        </p>
      </div>

      <div className="detector-composer__prompt image-composer__card">
        <input
          ref={inputRef}
          id={fieldId}
          type="file"
          accept={ACCEPT_ATTR}
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) accept(f);
            e.target.value = "";
          }}
        />

        {view === "result" && shown ? (
          <div className="detector-composer__result image-composer__result" role="region" aria-label={isDemo ? "AI detection demonstration result" : "AI detection preview result"}>
            <p className="detector-composer__result-kicker">AI Detection Result</p>
            <div className="detector-composer__result-score-row">
              <p className="detector-composer__result-score" aria-label={`AI detection score ${shown.score.toFixed(0)}%`}>
                {score.toFixed(0)}%
              </p>
              <div className="detector-composer__result-detail">
                <p className={`detector-composer__result-class${reveal < 1 ? " is-pending" : ""}`}>{classifyImage(shown.score)}</p>
                <div className="detector-composer__result-bar" aria-hidden="true">
                  <div className="detector-composer__result-bar-track">
                    <div className="detector-composer__result-bar-fill" style={{ width: `${score}%` }} />
                  </div>
                </div>
                <p className="detector-composer__result-legend">
                  <HeatLegend blobs={shown.blobs} />
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {view === "error" ? (
          <div className="detector-composer__error" role="alert">
            <p className="detector-composer__error-message">{error}</p>
            <div className="detector-composer__error-actions">
              <button type="button" className="detector-composer__retry" onClick={openPicker}>
                Choose another image
              </button>
            </div>
          </div>
        ) : null}

        <div className="image-composer__body">
          {shown && view !== "idle" && view !== "error" ? (
            <HeatmapImage
              className="image-composer__image"
              src={shown.src}
              alt={shown.alt}
              fit={shown.fit}
              blobs={view === "result" && heatOn ? shown.blobs : []}
              reveal={reveal}
              scanning={view === "processing"}
            />
          ) : (
            <button type="button" className="image-composer__drop" onClick={openPicker} data-detector-focus>
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <rect x="5" y="8" width="30" height="24" rx="4" />
                <circle cx="14" cy="16" r="3" />
                <path d="M5 28l9-8 7 6 5-4 9 7" />
              </svg>
              <span className="image-composer__drop-title">
                {dragOver ? "Drop the image to upload" : "Drag and drop an image here"}
              </span>
              <span className="image-composer__drop-sub">
                or <u>choose a file</u>
                <span className="image-composer__paste-hint"> · paste with Ctrl+V</span>
              </span>
              <span className="image-composer__drop-meta">{FORMATS_LABEL} · up to {MAX_MB} MB</span>
            </button>
          )}
          {view === "processing" ? (
            <p className="detector-composer__processing image-composer__processing" role="status" aria-live="polite">
              <span className="detector-composer__processing-label">
                {isDemo ? "Analyzing sample image" : "Simulating analysis"}
              </span>
              <span className="detector-composer__dots" aria-hidden="true">
                <span className="detector-composer__dot" />
                <span className="detector-composer__dot" />
                <span className="detector-composer__dot" />
              </span>
            </p>
          ) : null}
        </div>

        {view === "idle" || view === "error" ? (
          <div className="image-composer__samples">
            <span className="image-composer__samples-label">No image at hand? Try a sample</span>
            <ul>
              {IMAGE_SAMPLES.map((s, i) => (
                <li key={s.id}>
                  <button type="button" className="image-composer__thumb" onClick={() => pickSample(i)} aria-label={`Use sample: ${s.tab}`}>
                    <img src={s.src} alt="" />
                    <span>{s.tab}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="detector-composer__toolbar">
          <div className="detector-composer__tools">
            {view === "result" ? (
              <>
                {shown && shown.blobs.length > 0 ? (
                  <button type="button" className="detector-composer__paste" onClick={() => setHeatOn((v) => !v)} aria-pressed={heatOn} disabled={isDemo}>
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10z" />
                      <circle cx="10" cy="10" r="2.5" />
                    </svg>
                    {heatOn ? "Hide heatmap" : "Show heatmap"}
                  </button>
                ) : null}
                <button type="button" className="detector-composer__paste image-composer__pdf" disabled={isDemo}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 3v9m-4-4 4 4 4-4M4 15h12" />
                  </svg>
                  Download PDF
                </button>
              </>
            ) : (
              <button type="button" className="detector-composer__paste" onClick={openPicker} disabled={!isDemo && view === "processing"}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 13V4m-4 4 4-4 4 4M4 13v3h12v-3" />
                </svg>
                {!isDemo && shown && view !== "idle" && view !== "error" ? "Replace" : "Upload image"}
              </button>
            )}
            {view === "result" ? null : (
            <span className="detector-composer__count has-divider image-composer__file" title={shown && view !== "idle" && view !== "error" ? shown.name : undefined}>
              {shown && view !== "idle" && view !== "error" ? (
                <>
                  <span className="image-composer__file-name">{shown.name}</span> · {shown.size}
                </>
              ) : (
                `1 image · max ${MAX_MB} MB`
              )}
            </span>
            )}
          </div>
          {view === "result" && !isDemo ? (
            <button type="button" className="detector-composer__detect" onClick={reset}>
              New check
            </button>
          ) : (
            <button
              type="button"
              className="detector-composer__detect"
              onClick={view === "ready" && !isDemo ? detect : openPicker}
              disabled={!isDemo && view === "processing"}
            >
              {view === "processing" ? "Analyzing..." : view === "error" ? "Upload again" : "Detect AI"}
            </button>
          )}
        </div>
      </div>
      <div className="detector-composer__footnote">
        <span className="detector-composer__helper" role="status" aria-live="polite">{status}</span>
        {view === "ready" && !isDemo ? (
          <button type="button" className="image-composer__remove" onClick={reset}>Remove image</button>
        ) : (
          <span className="detector-composer__shortcut">⌘ / Ctrl + V</span>
        )}
      </div>
    </section>
  );
}

export default ImageComposer;
