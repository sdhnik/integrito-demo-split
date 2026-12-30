import { createContext, useContext } from "react";
import type { PaidPlanId } from "./data/plans";

/** Which page is showing: one of the detector landings, log in / sign up, or paying for a plan. Hash routes keep it working on GitHub Pages and in the preview shell. */
export type PageKind = "text" | "image" | "login" | "signup" | "checkout";

export const PAGE_HASH: Record<PageKind, string> = {
  text: "#/",
  image: "#/image-detector",
  login: "#/login",
  signup: "#/signup",
  checkout: "#/checkout",
};

export const pageFromHash = (hash: string): PageKind => {
  const route = hash.replace(/^#\/?/, "");
  if (route.startsWith("image-detector")) return "image";
  if (route.startsWith("login")) return "login";
  if (route.startsWith("signup")) return "signup";
  if (route.startsWith("checkout")) return "checkout";
  return "text";
};

export const PageContext = createContext<PageKind>("text");
export const usePage = () => useContext(PageContext);

/** The paid plan a visitor picked, carried in the hash: #/signup?plan=pro&billing=yearly */
export type PlanChoice = { plan: PaidPlanId; yearly: boolean };

/** Steps of paying, in the order they show. "pay" stands in for Stripe's own page. */
export type CheckoutStep = "redirect" | "pay" | "confirming" | "success" | "slow" | "canceled" | "free";
const STEPS: CheckoutStep[] = ["redirect", "pay", "confirming", "success", "slow", "canceled", "free"];

export const planHash = (page: "login" | "signup" | "checkout", { plan, yearly }: PlanChoice, extra: Record<string, string> = {}) =>
  `${PAGE_HASH[page]}?${new URLSearchParams({ plan, billing: yearly ? "yearly" : "monthly", ...extra })}`;

const hashParams = (hash: string) => new URLSearchParams(hash.split("?")[1] ?? "");

export function choiceFromHash(hash: string): PlanChoice | null {
  const params = hashParams(hash);
  const plan = params.get("plan");
  if (plan !== "starter" && plan !== "pro") return null;
  return { plan, yearly: params.get("billing") === "yearly" };
}

/** Paying, or signing up for a plan, needs a plan we sell. Without one the visitor is taken to the prices. */
export const PRICING_HASH = "#/pricing";
export function resolveHash(hash: string): string {
  const page = pageFromHash(hash);
  const wantsPlan = page === "checkout" || ((page === "login" || page === "signup") && hashParams(hash).has("plan"));
  return wantsPlan && !choiceFromHash(hash) ? PRICING_HASH : hash;
}

export function checkoutFromHash(hash: string) {
  const params = hashParams(hash);
  return {
    choice: choiceFromHash(hash) as PlanChoice,
    step: STEPS.find((s) => s === params.get("step")) ?? "redirect",
    slow: params.get("result") === "slow",
  };
}
