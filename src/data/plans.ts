import { WORDS_PER_CREDIT } from "../utils/textMetrics";

export type Kind = "text" | "image";
export type PaidPlanId = "starter" | "pro";

/** Plans, prices and credits from the functional requirements, words per check from the product. Yearly is billed upfront with 20% off. */
export type Plan = {
  id: "free" | PaidPlanId;
  name: string;
  monthly: number;
  yearly: number;
  /** What a yearly plan costs in one payment */
  billed?: number;
  blurb: Record<Kind, string>;
  credits: number;
  wordsPerCheck: number;
  cta: string;
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    yearly: 0,
    blurb: { text: "Try the detector on a few texts.", image: "Try the detector on a few images." },
    credits: 15,
    wordsPerCheck: 1375,
    cta: "Start for free",
  },
  {
    id: "starter",
    name: "Starter",
    monthly: 11.99,
    yearly: 9.59,
    billed: 115,
    blurb: { text: "For students, writers and editors.", image: "For journalists, sellers and creators." },
    credits: 250,
    wordsPerCheck: 55000,
    cta: "Get Starter",
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 29.99,
    yearly: 23.99,
    billed: 288,
    blurb: { text: "For those who check every day.", image: "For those who check every day." },
    credits: 750,
    wordsPerCheck: 55000,
    cta: "Get Pro",
    featured: true,
  },
];

/** The most a plan covers if all credits go to one type of check. */
export const planMax = ({ credits }: Plan) => ({
  aiWords: credits * WORDS_PER_CREDIT,
  similarityWords: Math.floor(credits / 2) * WORDS_PER_CREDIT,
  images: Math.floor(credits / 3),
});
