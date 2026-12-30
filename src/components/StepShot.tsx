import { Fragment } from "react";
import { SAMPLE_DETECTION_REPORT, SAMPLE_DOCUMENT_TEXT } from "../data/sampleDocument";
import { classifyImage, IMAGE_SAMPLES } from "../image/imageSamples";
import HeatmapImage, { HeatLegend } from "./HeatmapImage";
import TextScan from "./TextScan";
import "./StepShot.css";

/** Stills of the check window for the three steps. Decorative: the step text says the same. */
const LINES = SAMPLE_DOCUMENT_TEXT.split("\n").filter(Boolean);
const REPORT = SAMPLE_DETECTION_REPORT;
const isAi = (line: string) => REPORT.highlights.some((h) => h.start === SAMPLE_DOCUMENT_TEXT.indexOf(line));

function Score({ value, verdict }: { value: number; verdict: string }) {
  return (
    <div className="step-shot__score">
      <span className="step-shot__num">{value.toFixed(0)}%</span>
      <span className="step-shot__verdict">
        <b>{verdict}</b>
        <span className="step-shot__bar"><span style={{ width: `${value}%` }} /></span>
      </span>
    </div>
  );
}

export function TextShot({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="step-shot" aria-hidden="true">
      {step === 3 ? (
        <>
          <Score value={REPORT.score} verdict={REPORT.classification} />
          <p className="step-shot__legend"><i />{REPORT.legend[0].label}</p>
        </>
      ) : null}
      <div className="step-shot__doc">
        <p className="step-shot__text">
          {LINES.slice(1, step === 3 ? 5 : 4).map((line, i) => (
            <Fragment key={line}>
              {i > 0 && " "}
              {step === 3 && isAi(line) ? <mark className="mark-ai mark-ai--strong">{line}</mark> : line}
            </Fragment>
          ))}
        </p>
        {step === 2 ? <TextScan /> : null}
      </div>
      {step === 2 ? (
        <div className="step-shot__foot"><b>Analyzing sample text…</b></div>
      ) : (
        <div className="step-shot__foot"><span>Paste text</span><span className="step-shot__btn">Detect AI</span></div>
      )}
    </div>
  );
}

const PHOTO = IMAGE_SAMPLES[0];

export function ImageShot({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="step-shot" aria-hidden="true">
      {step === 3 ? <Score value={PHOTO.score} verdict={classifyImage(PHOTO.score)} /> : null}
      <HeatmapImage
        className="image-vis__img"
        src={PHOTO.src}
        alt=""
        scanning={step === 2}
        blobs={step === 3 ? PHOTO.blobs : []}
      />
      {step === 3 ? <HeatLegend blobs={PHOTO.blobs} /> : null}
      {step === 1 ? (
        <div className="step-shot__foot"><span>{PHOTO.file}</span><span className="step-shot__btn">Detect AI</span></div>
      ) : null}
      {step === 2 ? <div className="step-shot__foot"><b>Analyzing sample image…</b></div> : null}
    </div>
  );
}
