import { Fragment, useEffect, type ReactNode } from "react";
import AuthCard, { AuthLayout } from "../components/auth/AuthCard";
import PlanSummary from "../components/auth/PlanSummary";
import { planTerms } from "../components/auth/planTerms";
import { FREE_COVERS, FREE_CREDITS } from "../data/plans";
import { PAGE_HASH, planHash, type CheckoutStep, type PlanChoice } from "../page";

/**
 * Paying for a plan (#/checkout), after the "Integrito Cabinet" canvas.
 * A mock: no payment happens. The "pay" step stands in for Stripe's page: no card fields, only a choice of how the payment ends.
 * After payment the canvas shows the cabinet around the result; the cabinet is not in this prototype, so the result stands alone.
 */
/** Long enough to press "Not now" after the card has settled */
const REDIRECT_MS = 3500;
const CONFIRM_MS = 3000;

function Working({ children }: { children: string }) {
  return (
    <p className="auth-working" role="status">
      {children}
      <span aria-hidden="true"><i /><i /><i /></span>
    </p>
  );
}

const RESULT_ICON = {
  card: <><rect x="2.5" y="4.5" width="15" height="11" rx="2" /><path d="M2.5 8.5h15M5.5 12.5h3" /></>,
  check: <path d="m4.5 10.5 3.5 3.5 7.5-8" />,
  clock: <><circle cx="10" cy="10" r="7" /><path d="M10 6v4.3l2.8 1.7" /></>,
};

function Result({
  icon, warn = false, title, sub, extra, children,
}: {
  icon: keyof typeof RESULT_ICON;
  warn?: boolean;
  title: string;
  sub: string;
  extra?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="auth-result">
      <span className={`auth-result__icon${warn ? " is-warn" : ""}`}>
        <svg viewBox="0 0 20 20" aria-hidden="true">{RESULT_ICON[icon]}</svg>
      </span>
      <AuthCard title={title} sub={sub} focus>
        {extra}
        {children && <div className="auth-result__actions">{children}</div>}
        <p className="auth-note auth-card__demo">This is a demo. Nothing was charged.</p>
      </AuthCard>
    </div>
  );
}

function CheckoutPage({ choice, step, slow }: { choice: PlanChoice; step: CheckoutStep; slow: boolean }) {
  const { plan, due, renews } = planTerms(choice);
  const to = (next: CheckoutStep, result?: "slow") =>
    planHash("checkout", choice, { step: next, ...(result && { result }) });
  const after = step === "redirect" ? to("pay") : step === "confirming" ? to(slow ? "slow" : "success") : null;

  /* Waiting steps move on by themselves and replace their history entry, so Back never lands on them */
  useEffect(() => {
    if (!after) return;
    const timer = window.setTimeout(() => window.location.replace(after), step === "redirect" ? REDIRECT_MS : CONFIRM_MS);
    return () => window.clearTimeout(timer);
  }, [after, step]);

  const home = PAGE_HASH.text;
  const screens: Record<CheckoutStep, ReactNode> = {
    redirect: (
      <AuthCard
        title="Taking you to Stripe"
        sub="Step 2 of 2. You enter your card on the Stripe page, and we never see its number."
        aside={<PlanSummary choice={choice} />}
        focus
      >
        <Working>Opening the payment page</Working>
        <button type="button" className="auth-btn auth-btn--ghost" onClick={() => window.location.replace(to("pay"))}>
          Open it now
        </button>
        <a className="auth-link auth-link--center" href={to("free")}>Not now, continue with Free</a>
      </AuthCard>
    ),
    pay: (
      <AuthCard
        title="Demo payment"
        sub="In the real product, the Stripe payment page opens here. In this demo, you choose how the payment ends."
        aside={<PlanSummary choice={choice} />}
        focus
      >
        <p className="auth-demo">No card needed. Nothing will be charged.</p>
        <a className="auth-btn" href={to("confirming")}>Payment goes through</a>
        <a className="auth-btn auth-btn--ghost" href={to("confirming", "slow")}>Payment takes longer</a>
        <a className="auth-link auth-link--center" href={to("canceled")}>Leave without paying</a>
      </AuthCard>
    ),
    confirming: (
      <Result
        icon="card"
        title="Confirming your payment"
        sub={`This usually takes a few seconds. You can leave this page, and ${plan.name} will turn on by itself.`}
        extra={<Working>Waiting for Stripe</Working>}
      >
        <a className="auth-btn auth-btn--ghost" href={home}>Back to the site</a>
      </Result>
    ),
    success: (
      <Result
        icon="check"
        title={`${plan.name} is active`}
        sub={`Your ${plan.credits} credits are ready to use. The receipt is on its way to your email.`}
        extra={
          <dl className="auth-receipt">
            <dt>Plan</dt><dd>{plan.name}, billed {choice.yearly ? "yearly" : "monthly"}</dd>
            <dt>Paid today</dt><dd>{due}</dd>
            <dt>Credits</dt><dd>{plan.credits} a month</dd>
            <dt>Next payment</dt><dd>{renews}</dd>
          </dl>
        }
      >
        <a className="auth-btn" href={home}>Start a check</a>
      </Result>
    ),
    slow: (
      <Result
        icon="clock"
        warn
        title="Your payment is taking longer than usual"
        sub={`Please do not pay again. Stripe has not confirmed it yet. We will email you when ${plan.name} is active.`}
      >
        <a className="auth-btn auth-btn--ghost" href={home}>Back to the site</a>
        <a className="auth-btn" href={to("confirming")}>Check again</a>
      </Result>
    ),
    canceled: (
      <Result
        icon="card"
        title="You have not finished the payment"
        sub="You were not charged. Your account is ready on the Free plan with 15 credits a month."
      >
        <a className="auth-btn auth-btn--ghost" href={home}>Continue with Free</a>
        <a className="auth-btn" href={to("redirect")}>Try again</a>
      </Result>
    ),
    free: (
      <Result icon="check" title="Your account is ready" sub={`You are on the Free plan: ${FREE_CREDITS} credits every month, ${FREE_COVERS}.`}>
        <a className="auth-btn" href={home}>Start a check</a>
      </Result>
    ),
  };

  return (
    <AuthLayout>
      <Fragment key={step}>{screens[step]}</Fragment>
    </AuthLayout>
  );
}

export default CheckoutPage;
