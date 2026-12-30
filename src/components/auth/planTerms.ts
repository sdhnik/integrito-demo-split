import { PLANS, type Plan } from "../../data/plans";
import type { PlanChoice } from "../../page";

/** One month or one year from today; the 31st falls back to the last day of a shorter month. */
function renewalDate(yearly: boolean): string {
  const now = new Date();
  const month = now.getMonth() + (yearly ? 12 : 1);
  const lastDay = new Date(now.getFullYear(), month + 1, 0).getDate();
  return new Date(now.getFullYear(), month, Math.min(now.getDate(), lastDay)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function planTerms({ plan: id, yearly }: PlanChoice) {
  const plan = PLANS.find((p) => p.id === id) as Plan;
  return {
    plan,
    perMonth: `$${yearly ? plan.yearly : plan.monthly}`,
    due: `$${yearly ? plan.billed : plan.monthly}`,
    billing: yearly ? `$${plan.billed} billed once a year` : "Billed monthly",
    renews: renewalDate(yearly),
  };
}
