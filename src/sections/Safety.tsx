import "./Safety.css";

/** "Your content, our safety guarantees" — 5 guarantees from the doc. */
const ICONS = [
  // delete: trash can
  <><path d="M4 7h16" /><path d="M9 7V4.5h6V7" /><path d="M6 7l1 13h10l1-13" /><path d="M10 11v5.5M14 11v5.5" /></>,
  // confidential: padlock
  <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /><path d="M12 14.5v2.5" /></>,
  // never published: eye crossed out
  <><path d="M3 12s3.5-6.5 9-6.5 9 6.5 9 6.5-3.5 6.5-9 6.5S3 12 3 12z" /><circle cx="12" cy="12" r="2.8" /><path d="M4 20L20 4" /></>,
  // not used to train AI: chip with a slash
  <><rect x="6.5" y="6.5" width="11" height="11" rx="2" /><path d="M10 3v3.5M14 3v3.5M10 17.5V21M14 17.5V21M3 10h3.5M3 14h3.5M17.5 10H21M17.5 14H21" /><path d="M4 20L20 4" /></>,
  // data protection: shield with a check
  <><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
];

const ITEMS = [
  ["You can delete your content at any time.", "You have access to your checks history and can delete papers submitted for scanning."],
  ["Your content stays confidential.", "We don't use submitted content for advertising and marketing purposes. All the reviews and use cases are published with the customer's consent."],
  ["We never publish submitted works online.", "We never post the papers submitted for checking or leak our databases. Hence, you don't have to worry about your content safety or fear of finding it published online."],
  ["We don't use submitted writing to train AI.", "Our experts use the British Academic Written English collection as part of human-written text corpora and generate content using the latest AI models to train, upgrade, and test our AI detector. We don't use customers' content for training or tests."],
  ["We protect our customers' data.", "We follow European data protection and safeguard our clients' information."],
] as const;

function Safety({
  title = "Your content, our safety guarantees",
  lede,
  items = ITEMS,
}: {
  title?: string;
  lede?: string;
  items?: readonly (readonly [string, string])[];
}) {
  return (
    <section className="section section--tint safety" aria-labelledby="safety-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="safety-title" className="section__title">
            {title}
          </h2>
          {lede ? <p className="section__lede">{lede}</p> : null}
        </header>
        <ul className="safety__grid">
          {items.map(([title, body], i) => (
            <li key={title} className="safety__item">
              <span className="safety__badge" aria-hidden="true">
                <svg className="safety__icon" viewBox="0 0 24 24">{ICONS[i]}</svg>
              </span>
              <h3 className="safety__title">{title}</h3>
              <p className="safety__body editorial-lede">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Safety;
