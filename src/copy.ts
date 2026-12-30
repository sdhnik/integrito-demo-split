/**
 * Which wording the landings use. The design is the same in both.
 *   "short"    — after the design review (shorter trust cards, new comparison, one button name)
 *   "original" — the wording before the review
 *
 * TO ROLL BACK THE TEXT: change DEFAULT_COPY to "original" and push to main.
 * To preview without changing the site, add ?copy=original (or ?copy=short) before the # in the address.
 *
 * Plans, credits, limits and the name "Similarity Checker" are product decisions and stay the same in both.
 */
type CopyVersion = "short" | "original";

const DEFAULT_COPY: CopyVersion = "short";

const asked = new URLSearchParams(window.location.search).get("copy");

export const ORIGINAL_COPY = (asked === "original" || asked === "short" ? asked : DEFAULT_COPY) === "original";
