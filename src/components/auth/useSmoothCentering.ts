import { useLayoutEffect, type RefObject } from "react";

const MOVE_MS = 900;
const EASING = "cubic-bezier(0.45, 0, 0.15, 1)";
/** The card waits this long after the last key or press, so a field never slides away under the hand */
const HOLD_MS = 450;

/** Log in, Sign up and payment are separate pages: the next one starts from where the card of the last one stood. */
let handoff = { top: 0, at: -Infinity };

/**
 * The card (last child of `main`) is centred by CSS. When its content changes, it does not jump to the new centre:
 * it stays where it was and drifts there slowly.
 */
export function useSmoothCentering(mainRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = () => `${window.innerWidth}x${window.innerHeight}`;

    let card: HTMLElement | null = null;
    let motion: Animation | null = null;
    let top = performance.now() - handoff.at < 100 ? handoff.top : null;
    let size = viewport();

    /** How far the card still is from its centre */
    const offset = () =>
      card && motion?.playState === "running" ? new DOMMatrix(getComputedStyle(card).transform).f : 0;

    const drift = (from: number, delay: number) => {
      motion?.cancel();
      motion = null;
      if (!card || Math.abs(from) < 1 || reduced.matches) return;
      motion = card.animate([{ transform: `translateY(${from}px)` }, { transform: "none" }], {
        duration: MOVE_MS, delay, easing: EASING, fill: "backwards",
      });
    };

    const sync = () => {
      const next = main.lastElementChild as HTMLElement | null;
      if (!next) return;
      const shownAt = top === null ? null : top + offset();
      const replaced = next !== card;
      if (replaced) {
        motion?.cancel();
        motion = null;
        if (card) observer.unobserve(card);
        card = next;
        observer.observe(card);
      }
      const moved = top !== next.offsetTop;
      top = next.offsetTop;
      /* A resized window or a late font is not a change of content */
      const snap = shownAt === null || size !== viewport() || document.fonts.status === "loading";
      size = viewport();
      if (snap) drift(0, 0);
      else if (moved || replaced) drift(shownAt - top, replaced ? 0 : HOLD_MS);
    };

    const hold = () => {
      const rest = offset();
      if (rest) drift(rest, HOLD_MS);
    };

    const observer = new ResizeObserver(sync);
    const swaps = new MutationObserver(sync);
    sync();
    observer.observe(main);
    swaps.observe(main, { childList: true });
    main.addEventListener("input", hold);
    main.addEventListener("pointerdown", hold);
    return () => {
      if (top !== null) handoff = { top: top + offset(), at: performance.now() };
      motion?.cancel();
      observer.disconnect();
      swaps.disconnect();
      main.removeEventListener("input", hold);
      main.removeEventListener("pointerdown", hold);
    };
  }, [mainRef]);
}
