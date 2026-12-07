import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Tip.css";

/**
 * Small tooltip: hover, keyboard focus or tap. Rendered in a portal with fixed
 * position so scroll boxes and sticky cells never clip it.
 */
function Tip({ content, children, icon = false }: { content: ReactNode; children: ReactNode; icon?: boolean }) {
  const id = useId();
  const trigger = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number; below: boolean } | null>(null);

  useLayoutEffect(() => {
    if (!open || !trigger.current || !bubble.current) return;
    const t = trigger.current.getBoundingClientRect();
    const b = bubble.current.getBoundingClientRect();
    const below = t.top - b.height - 10 < 64;
    const x = Math.min(Math.max(t.left + t.width / 2 - b.width / 2, 8), window.innerWidth - b.width - 8);
    setPos({ x, y: below ? t.bottom + 8 : t.top - b.height - 8, below });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (e: PointerEvent) => {
      if (!trigger.current?.contains(e.target as Node)) close();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const show = () => { setPos(null); setOpen(true); };

  return (
    <>
      <span
        ref={trigger}
        className={`tip-trigger${icon ? " has-icon" : ""}`}
        tabIndex={0}
        aria-describedby={open ? id : undefined}
        onMouseEnter={show}
        onMouseLeave={() => setOpen(false)}
        onFocus={show}
        onBlur={() => setOpen(false)}
        onClick={(e) => { e.stopPropagation(); open ? setOpen(false) : show(); }}
      >
        {children}
        {icon && (
          <svg className="tip-trigger__icon" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 7.2v3.8M8 5h.01" />
          </svg>
        )}
      </span>
      {open &&
        createPortal(
          <div
            ref={bubble}
            id={id}
            role="tooltip"
            className={`tip${pos ? " is-shown" : ""}${pos?.below ? " is-below" : ""}`}
            style={pos ? { left: pos.x, top: pos.y } : { left: 0, top: 0 }}
          >
            {content}
          </div>,
          document.body,
        )}
    </>
  );
}

export default Tip;
