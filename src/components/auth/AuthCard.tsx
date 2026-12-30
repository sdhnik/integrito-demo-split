import { useEffect, useRef, useState, type ReactNode } from "react";
import logoBlack from "../../assets/integrito-mark-black.svg";
import logoWhite from "../../assets/integrito-mark-white.svg";
import { BRAND_LEDE, BRAND_TITLE, TOOLS } from "../../data/brand";
import { PAGE_HASH } from "../../page";
import { applyTheme, getCurrentTheme } from "../../theme";
import SpiralBackground from "../SpiralBackground";
import ThemeButton from "../ThemeButton";
import { stay } from "./stay";
import { useSmoothCentering } from "./useSmoothCentering";
import "../../sections/Hero.css";
import "./auth.css";

/** Page around the log in, sign up and payment cards. With `pitch` the card shares the row with the brand copy, otherwise it is centred. */
export function AuthLayout({ pitch = false, children }: { pitch?: boolean; children: ReactNode }) {
  const [theme, setTheme] = useState(getCurrentTheme);
  useEffect(() => {
    const sync = () => setTheme(getCurrentTheme());
    window.addEventListener("integrito-theme", sync);
    return () => window.removeEventListener("integrito-theme", sync);
  }, []);

  const main = useRef<HTMLElement>(null);
  useSmoothCentering(main);

  return (
    <div className="auth">
      <SpiralBackground />
      <header className="auth__header">
        <a href={PAGE_HASH.text} aria-label="Integrito home">
          <img src={theme === "dark" ? logoWhite : logoBlack} alt="integrito" width={185} height={38} />
        </a>
        <ThemeButton theme={theme} onChange={applyTheme} />
      </header>
      <main ref={main} className={`auth__main${pitch ? "" : " auth__main--centered"}`}>
        {/* The brand block's copy in the landing's left column; hidden on small screens */}
        {pitch && (
          <div className="auth__pitch">
            <p className="hero-copy__title auth__title">{BRAND_TITLE}</p>
            <p className="auth__lede">{BRAND_LEDE}</p>
            <ul className="auth__tools">
              {TOOLS.map((t) => (
                <li key={t.name}>
                  <strong>{t.name}</strong>
                  <span>{t.body}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {children}
      </main>
      <footer className="auth__footer">
        {["Terms", "Privacy", "Refund policy"].map((label) => (
          <a key={label} href="#top" onClick={stay}>{label}</a>
        ))}
      </footer>
    </div>
  );
}

/** With `aside` (the chosen plan) the card gets wide: form on the left, plan on the right; on phones the plan sits above the form. */
function AuthCard({
  title, sub, aside, focus = false, children,
}: {
  title: string;
  sub?: ReactNode;
  aside?: ReactNode;
  focus?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  /* A new step replaces the form, so keyboard and screen reader users are taken to its title */
  useEffect(() => {
    if (!focus) return;
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [focus]);
  return (
    <section className={`auth-card${aside ? " auth-card--plan" : ""}`} aria-labelledby="auth-title">
      <div className="auth-card__head">
        <h1 id="auth-title" ref={ref} tabIndex={-1} className="auth-card__title">{title}</h1>
        {sub && <p className="auth-card__sub">{sub}</p>}
      </div>
      {aside}
      <div className="auth-card__body">{children}</div>
    </section>
  );
}

export default AuthCard;
