import "./ActivityReport.css";

/**
 * "Prove your content's authorship" — CTA band for the activity report.
 * Visual is an illustration of a writing timeline, not real product UI.
 */
const SESSIONS = [
  { day: "Mon", w: 34 },
  { day: "Tue", w: 58 },
  { day: "Wed", w: 22 },
  { day: "Thu", w: 76 },
  { day: "Fri", w: 46 },
];

function ActivityReport() {
  return (
    <section className="activity" aria-labelledby="activity-title">
      <div className="activity__container">
        <div className="activity__copy">
          <h2 id="activity-title" className="activity__title">
            Prove your content's authorship
          </h2>
          <p className="activity__lede">
            Download our extension & use an activity report to demonstrate your
            writing process and prove honest work!
          </p>
          <button type="button" className="activity__cta">
            Try activity report
          </button>
        </div>

        <figure className="activity__visual" aria-hidden="true">
          <div className="activity__card">
            <p className="activity__card-title">Writing activity</p>
            <ul className="activity__bars">
              {SESSIONS.map((s) => (
                <li key={s.day}>
                  <span className="activity__day">{s.day}</span>
                  <span className="activity__track">
                    <span style={{ width: `${s.w}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="placeholder-note">Illustration</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default ActivityReport;
