import { useEffect, useLayoutEffect, useRef, useState } from "react";
import logoBlack from "../assets/integrito-mark-black.svg";
import logoWhite from "../assets/integrito-mark-white.svg";
import {
  applyTheme,
  getCurrentTheme,
  getPreferredTheme,
  type Theme,
} from "../theme";
import { PAGE_HASH, usePage, type PageKind } from "../page";
import { goToDetector } from "./InlineCta";
import ThemeSwitcher from "./ThemeSwitcher";
import "./Header.css";

const NAV_ITEMS: { id: string; label: string; page?: PageKind }[] = [
  { id: "ai-text", label: "AI Text Detector", page: "text" },
  { id: "ai-image", label: "AI Image Detector", page: "image" },
];

/**
 * Header — theme switcher transferred from integrito.app (Step 2.5).
 * App-wide theme via document.documentElement.dataset.theme.
 */
function Header() {
  const page = usePage();
  const headerRef = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<Theme>(() => getPreferredTheme());
  const [menuOpen, setMenuOpen] = useState(false);
  const [past, setPast] = useState(false);
  const checkLabel = page === "image" ? "Check your image" : "Check your text";

  /* Phone and tablet: once the check window is out of view, the header button leads back to it */
  useEffect(() => {
    const sync = () => {
      const el = document.querySelector(".workspace-rail");
      setPast(!!el && el.getBoundingClientRect().bottom < 56);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [page]);

  /* Mobile menu: Escape closes, page does not scroll underneath,
     and it closes itself when the viewport grows past the mobile breakpoint. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setMenuOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const sync = (event: Event) => {
      setTheme((event as CustomEvent<Theme>).detail);
    };
    window.addEventListener("integrito-theme", sync);
    setTheme(getCurrentTheme());
    return () => window.removeEventListener("integrito-theme", sync);
  }, []);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const publishHeight = () => {
      document.documentElement.style.setProperty(
        "--header-height",
        `${el.offsetHeight}px`
      );
    };

    publishHeight();
    const observer = new ResizeObserver(publishHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isDark = theme === "dark";
  const changeTheme = (next: Theme) => {
    applyTheme(next);
    setTheme(next);
  };
  const logoSrc = isDark ? logoWhite : logoBlack;

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header__inner">
        <div className="site-header__left">
          <a
            className="site-header__brand"
            href={PAGE_HASH.text}
            aria-label="Integrito home"
          >
            <img
              className="site-header__logo"
              src={logoSrc}
              alt="integrito"
              width={185}
              height={38}
            />
          </a>

          <nav className="site-header__nav" aria-label="Product">
            {NAV_ITEMS.map((item) =>
              item.page ? (
                <a
                  key={item.id}
                  className={`site-header__link site-header__link--${item.page === page ? "active" : "inactive"}`}
                  href={PAGE_HASH[item.page]}
                  aria-current={item.page === page ? "page" : undefined}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  className="site-header__link site-header__link--inactive"
                >
                  {item.label}
                </button>
              )
            )}
          </nav>
        </div>

        <div className="site-header__actions">
          <button type="button" className="site-header__login">
            Log in
          </button>
          <button type="button" className={`site-header__signup${past ? " is-past" : ""}`}>
            Start free trial
          </button>
          <button type="button" className={`site-header__signup site-header__check${past ? " is-past" : ""}`} onClick={goToDetector}>
            {checkLabel}
          </button>
          <button
            type="button"
            className="site-header__theme"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => changeTheme(isDark ? "light" : "dark")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {isDark ? (
                <>
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              ) : (
                <path d="M20.5 14a9 9 0 0 1-10.5-10.5A9 9 0 1 0 20.5 14Z" />
              )}
            </svg>
          </button>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="site-header__burger" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="site-mobile-menu"
        className="site-header__drawer"
        hidden={!menuOpen}
      >
        <nav className="site-header__drawer-nav" aria-label="Product">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className={`site-header__drawer-link${item.page === page ? " is-active" : ""}`}
              href={item.page ? PAGE_HASH[item.page] : undefined}
              aria-current={item.page === page ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-header__drawer-foot">
          <div className="site-header__drawer-theme">
            <span>Theme</span>
            <ThemeSwitcher theme={theme} onChange={changeTheme} />
          </div>
          <button
            type="button"
            className="site-header__signup site-header__drawer-check"
            onClick={() => {
              setMenuOpen(false);
              goToDetector();
            }}
          >
            {checkLabel}
          </button>
          <button type="button" className="site-header__drawer-login">
            Log in
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
