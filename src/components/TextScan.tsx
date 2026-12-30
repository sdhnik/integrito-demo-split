import "./TextScan.css";

/** Light band that sweeps over a text while it is analyzed (text twin of the image scan). */
function TextScan({ exiting = false }: { exiting?: boolean }) {
  return (
    <span className={`text-scan${exiting ? " is-exiting" : ""}`} aria-hidden="true">
      <span className="text-scan__band" />
    </span>
  );
}

export default TextScan;
