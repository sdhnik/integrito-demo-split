import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { HeatBlob } from "../image/imageSamples";
import "./HeatmapImage.css";

type Props = {
  src: string;
  alt: string;
  blobs?: HeatBlob[];
  /** 0…1 — heatmap fade-in, driven by the parent. */
  reveal?: number;
  scanning?: boolean;
  /** Letterbox (contain) for user uploads; cover for samples. */
  fit?: "cover" | "contain";
  className?: string;
};

export function HeatLegend({ blobs }: { blobs: HeatBlob[] }) {
  if (!blobs.length) return <span className="heat-legend">No areas flagged</span>;
  return (
    <span className="heat-legend">
      <span className="heat-swatch" aria-hidden="true" />
      AI traces on the heatmap
    </span>
  );
}

/**
 * Image + AI heatmap overlay (soft blobs where AI traces were found).
 * The overlay stretches over the image box; blob coordinates are in % of it.
 */
function HeatmapImage({ src, alt, blobs = [], reveal = 1, scanning = false, fit = "cover", className }: Props) {
  const uid = useId().replace(/:/g, "");
  const boxRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(0);
  /* The src that is on screen: the heatmap waits for it, so it never shows over an empty box */
  const [shownSrc, setShownSrc] = useState("");
  const [frame, setFrame] = useState<CSSProperties | undefined>(undefined);

  /* Contain: size the frame to the picture so the heatmap never spills onto the letterbox */
  useEffect(() => {
    const box = boxRef.current;
    if (fit !== "contain" || !box || !ratio) {
      setFrame(undefined);
      return;
    }
    const sync = () => {
      const { width, height } = box.getBoundingClientRect();
      if (!width || !height) return;
      const w = Math.min(width, height * ratio);
      setFrame({ width: w, height: w / ratio });
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(box);
    return () => ro.disconnect();
  }, [fit, ratio]);

  return (
    <div ref={boxRef} className={`heatmap-image heatmap-image--${fit}${scanning ? " is-scanning" : ""}${className ? ` ${className}` : ""}`}>
      <div className="heatmap-image__frame" style={frame}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        onLoad={(e) => {
          const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
          if (w && h) setRatio(w / h);
          setShownSrc(src);
        }}
      />
      {blobs.length > 0 && (
        <svg
          className="heatmap-image__heat"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ opacity: shownSrc === src ? Math.max(0, Math.min(1, reveal)) : 0 }}
        >
          <defs>
            {blobs.map((b, i) => (
              <radialGradient key={i} id={`${uid}-h${i}`}>
                <stop offset="0" stopColor="#ff3d81" stopOpacity={0.85 * b.k} />
                <stop offset=".45" stopColor="#8b46ff" stopOpacity={0.55 * b.k} />
                <stop offset="1" stopColor="#8b46ff" stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>
          {blobs.map((b, i) => (
            <ellipse key={i} cx={b.x} cy={b.y} rx={b.r} ry={b.r * 1.5} fill={`url(#${uid}-h${i})`} />
          ))}
        </svg>
      )}
      {scanning && <span className="heatmap-image__scan" aria-hidden="true" />}
      </div>
    </div>
  );
}

export default HeatmapImage;
