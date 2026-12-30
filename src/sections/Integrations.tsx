import type { ReactNode } from "react";
import ActivityReport from "./ActivityReport";
import "./Integrations.css";

/** "Check wherever you text" — 4 integration cards (Pangram enterprise cards pattern). */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg className="integrations__icon" viewBox="0 0 32 32" aria-hidden="true">
    {children}
  </svg>
);

const ITEMS = [
  {
    title: "Browser extension for Chrome, Firefox, and Edge",
    body: "Use our AI detector with one click on any webpage with Google Chrome, Mozilla Firefox, or Microsoft Edge browser extensions.",
    icon: (
      <Icon>
        <rect x="3" y="6" width="26" height="20" rx="3" />
        <path d="M3 11h26" />
        <circle cx="7" cy="8.5" r=".8" />
        <circle cx="10" cy="8.5" r=".8" />
        <path d="M12 18.5l3 3 6-6" />
      </Icon>
    ),
  },
  {
    title: "Google Docs add-\u2060on for writing",
    body: "Ensure your writing sounds original right in the process! Google Docs add-on evaluates your document's authenticity without extra steps.",
    icon: (
      <Icon>
        <path d="M8 3h11l6 6v20H8z" />
        <path d="M19 3v6h6" />
        <path d="M12 15h9M12 19h9M12 23h6" />
      </Icon>
    ),
  },
  {
    title: "LMS integrations for academia",
    body: "Teachers and students can ensure writing quality and honesty in one click, right on the learning platform. You can even check Quizzes & Discussions on Canvas and Brightspace.",
    icon: (
      <Icon>
        <path d="M2 12l14-6 14 6-14 6z" />
        <path d="M8 15v7c0 2 4 4 8 4s8-2 8-4v-7" />
        <path d="M30 12v8" />
      </Icon>
    ),
  },
  {
    title: "API access for developers",
    body: "Regardless of the project, you can build an AI content detector into any environment via API integration. Clear guidelines and constant support from our team make the process a breeze!",
    icon: (
      <Icon>
        <path d="M11 9l-7 7 7 7M21 9l7 7-7 7M18 6l-4 20" />
      </Icon>
    ),
  },
];

function Integrations() {
  return (
    <section className="section integrations" aria-labelledby="integrations-title">
      <div className="section__container">
        <header className="section__header">
          <h2 id="integrations-title" className="section__title">
            Check wherever you text
          </h2>
        </header>
        <ul className="integrations__grid">
          {ITEMS.map((it) => (
            <li key={it.title} className="integrations__card card">
              {it.icon}
              <h3 className="integrations__title">{it.title}</h3>
              <p className="integrations__body editorial-lede">{it.body}</p>
            </li>
          ))}
        </ul>
        <ActivityReport />
      </div>
    </section>
  );
}

export default Integrations;
