import "./ImageApi.css";

/** "Use AI Image Detector on any platform" — API callout (Integrations slot on the text page). Request/response is a SAMPLE. */
function ImageApi() {
  return (
    <section className="section image-api" aria-labelledby="image-api-title">
      <div className="section__container image-api__grid">
        <div className="image-api__copy">
          <h2 id="image-api-title" className="section__title">
            Use AI Image Detector on any platform
          </h2>
          <p className="section__lede">
            Integrate AI Image Detector into your workflow just the way you need
            it: check uploads on your marketplace, profile pictures on your
            platform, or documents in your KYC flow.
          </p>
          <ul className="image-api__points">
            <li>One request per image, score and heatmap in the response</li>
            <li>Same formats and 25 MB limit as on the website</li>
            <li>Clear guidelines and support from our team</li>
          </ul>
          <button type="button" className="image-api__btn">
            Get API access now
          </button>
        </div>

        <figure className="image-api__code card" aria-label="Sample API response">
          <div className="image-api__code-head">
            <span>POST /v1/image/detect</span>
            <span className="placeholder-note">Sample</span>
          </div>
          <pre>
            <code>
              {`{
  "file": "listing-photo.jpg",
  "score": 93.4,
  "verdict": "Potentially AI-generated",
  "heatmap": "https://…/heatmap.png",
  "report_pdf": "https://…/report.pdf"
}`}
            </code>
          </pre>
        </figure>
      </div>
    </section>
  );
}

export default ImageApi;
