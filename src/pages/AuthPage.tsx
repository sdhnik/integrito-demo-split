import { useState, type FormEvent, type ReactNode } from "react";
import AuthCard, { AuthLayout } from "../components/auth/AuthCard";
import { stay } from "../components/auth/stay";
import PlanSummary from "../components/auth/PlanSummary";
import { FREE_COVERS, FREE_CREDITS, PLANS } from "../data/plans";
import { PAGE_HASH, planHash, type PlanChoice } from "../page";

/**
 * Log in (#/login) and Sign up (#/signup), after the "Integrito Cabinet" canvas.
 * Everything is a mock: nothing the visitor types is sent or stored.
 * To show the error states: password "wrongpass" on Log in, email "anna@example.com" on Sign up.
 */
const DEMO_EMAIL = "anna@example.com";
const DEMO_WRONG_PASSWORD = "wrongpass";
const MIN_PASSWORD = 12;

type Provider = "Google" | "Microsoft";
type Errors = { email?: ReactNode; password?: string; terms?: string };

const PROVIDER_ICON: Record<Provider, ReactNode> = {
  Google: (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l6.193 5.237C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  ),
  Microsoft: (
    <svg width="18" height="18" viewBox="0 0 21 21" aria-hidden="true" style={{ marginInline: 1 }}>
      <path fill="#F25022" d="M0 0h10v10H0z" />
      <path fill="#7FBA00" d="M11 0h10v10H11z" />
      <path fill="#00A4EF" d="M0 11h10v10H0z" />
      <path fill="#FFB900" d="M11 11h10v10H11z" />
    </svg>
  ),
};

function emailError(email: string): string | undefined {
  if (!email.trim()) return "Enter your email.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Check the email, it looks incomplete.";
}

function Field({
  id, label, type, autoComplete, value, onChange, error, hint, met = false, aside,
}: {
  id: string;
  label: string;
  type: "email" | "password";
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: ReactNode;
  hint?: string;
  /** The hint's condition is fulfilled */
  met?: boolean;
  aside?: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  const note = error || hint;
  return (
    <div className="auth-field">
      <label className="auth-field__label" htmlFor={id}>{label}</label>
      <div className="auth-field__box">
        <input
          id={id}
          name={type}
          type={type === "password" && shown ? "text" : type}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
        />
        {type === "password" && (
          <button
            type="button"
            className="auth-field__show"
            aria-label={shown ? "Hide password" : "Show password"}
            onClick={() => setShown(!shown)}
          >
            {shown ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {note && (
        <p id={`${id}-note`} className={`auth-note${error ? " is-error" : met ? " is-met" : ""}`} role={error ? "alert" : undefined}>
          {!error && met && <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" /></svg>}
          {note}
        </p>
      )}
      {/* Shown beside the label, but after the input in the tab order */}
      {aside && <div className="auth-field__aside">{aside}</div>}
    </div>
  );
}

function Checkbox({
  checked, onChange, error, children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="auth-check">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "auth-check-note" : undefined}
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id="auth-check-note" className="auth-note auth-check__note is-error" role="alert">{error}</p>
      )}
    </div>
  );
}

const TERMS = (
  <>
    I agree to the <a href="#top" onClick={stay}>Terms of Service</a> and{" "}
    <a href="#top" onClick={stay}>Privacy Policy</a>
  </>
);

function Providers({ onPick }: { onPick: (provider: Provider) => void }) {
  return (
    <>
      <div className="auth-providers">
        {(["Google", "Microsoft"] as const).map((name) => (
          <button key={name} type="button" className="auth-btn auth-btn--ghost" onClick={() => onPick(name)}>
            {PROVIDER_ICON[name]}
            Continue with {name}
          </button>
        ))}
      </div>
      <div className="auth-or" aria-hidden="true">or</div>
    </>
  );
}

const NEXT_STEP = "Step 1 of 2. Payment is the next step.";
const planName = (choice: PlanChoice) => PLANS.find((p) => p.id === choice.plan)?.name;
/** The plan lives in the address, so a change there replaces the entry instead of adding to the history. */
const changePlan = (page: "login" | "signup") => (choice: PlanChoice) => {
  /* Announced by hand: the browser's own event comes a moment later, and the radio would flick back meanwhile */
  window.history.replaceState(null, "", planHash(page, choice));
  window.dispatchEvent(new HashChangeEvent("hashchange"));
};
const goToPayment = (choice: PlanChoice) => {
  window.location.hash = planHash("checkout", choice);
};

/** Without a plan both flows end here: the cabinet is not in this prototype yet, so the card leads back to the detector. */
function Done({ title, sub }: { title: string; sub: string }) {
  return (
    <AuthCard title={title} sub={sub} focus>
      <a className="auth-btn" href={PAGE_HASH.text}>Check your text</a>
      <p className="auth-note auth-card__demo">This is a demo. Nothing you typed was sent or saved.</p>
    </AuthCard>
  );
}

/** Moves to the first field with an error once the errors are on the page. */
function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

function LoginForm({ choice }: { choice: PlanChoice | null }) {
  const onPlan = changePlan("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keep, setKeep] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const finish = () => (choice ? goToPayment(choice) : setDone(true));

  if (done) return <Done title="You are logged in" sub="Your dashboard will open here once it is ready." />;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {
      email: emailError(email),
      password: !password
        ? "Enter your password."
        : password === DEMO_WRONG_PASSWORD
          ? "The email or password is not right."
          : undefined,
    };
    setErrors(next);
    if (next.email || next.password) focusFirstError(e.currentTarget);
    else finish();
  };

  return (
    <AuthCard
      title={choice ? `Log in to\u00a0get\u00a0${planName(choice)}` : "Log in"}
      sub={choice && NEXT_STEP}
      aside={choice && <PlanSummary choice={choice} onChange={onPlan} />}
    >
      <Providers onPick={finish} />
      <form className="auth-form" noValidate onSubmit={submit}>
        <Field
          id="login-email" label="Email" type="email" autoComplete="email"
          value={email} error={errors.email}
          onChange={(v) => { setEmail(v); setErrors({ ...errors, email: undefined }); }}
        />
        <Field
          id="login-password" label="Password" type="password" autoComplete="current-password"
          value={password} error={errors.password}
          onChange={(v) => { setPassword(v); setErrors({ ...errors, password: undefined }); }}
          aside={<a className="auth-link" href="#top" onClick={stay}>Forgot password?</a>}
        />
        <Checkbox checked={keep} onChange={setKeep}>Keep me logged in for 30 days</Checkbox>
        <button type="submit" className="auth-btn">{choice ? "Continue to payment" : "Log in"}</button>
      </form>
      <p className="auth-alt">No account yet? <a href={choice ? planHash("signup", choice) : PAGE_HASH.signup}>Sign up</a></p>
    </AuthCard>
  );
}

function SignupForm({ choice }: { choice: PlanChoice | null }) {
  const onPlan = changePlan("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [provider, setProvider] = useState<Provider | null>(null);
  const [done, setDone] = useState(false);
  const finish = () => (choice ? goToPayment(choice) : setDone(true));
  const loginHref = choice ? planHash("login", choice) : PAGE_HASH.login;

  if (done) return <Done title="Your account is created" sub={`You have ${FREE_CREDITS} free credits every month: ${FREE_COVERS}.`} />;

  const termsError = terms ? undefined : "Agree to continue.";
  const changeTerms = (v: boolean) => {
    setTerms(v);
    setErrors({ ...errors, terms: undefined });
  };

  /* First visit with Google or Microsoft: only the terms are left to accept */
  if (provider) {
    return (
      <AuthCard
        key={provider}
        title="One last step"
        sub={`We will create your account with ${provider}.${choice ? " Payment is the next step." : ""}`}
        aside={choice && <PlanSummary choice={choice} onChange={onPlan} />}
        focus
      >
        <form
          className="auth-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setErrors({ terms: termsError });
            if (termsError) focusFirstError(e.currentTarget);
            else finish();
          }}
        >
          <div className="auth-who">
            {PROVIDER_ICON[provider]}
            <p><strong>Anna Kovalenko</strong><br />{DEMO_EMAIL}</p>
          </div>
          <Checkbox checked={terms} onChange={changeTerms} error={errors.terms}>{TERMS}</Checkbox>
          <button type="submit" className="auth-btn">{choice ? "Continue to payment" : "Create account"}</button>
        </form>
        <button
          type="button"
          className="auth-link auth-link--center"
          onClick={() => { setProvider(null); setErrors({}); }}
        >
          Use another account
        </button>
      </AuthCard>
    );
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const taken = email.trim().toLowerCase() === DEMO_EMAIL;
    const next: Errors = {
      email: taken
        ? <>We couldn't create an account with this email. Try <a href={loginHref}>logging in</a> or resetting your password.</>
        : emailError(email),
      password: password.length < MIN_PASSWORD ? `Too short. Use at least ${MIN_PASSWORD} characters.` : undefined,
      terms: termsError,
    };
    setErrors(next);
    if (next.email || next.password || next.terms) focusFirstError(e.currentTarget);
    else finish();
  };

  return (
    <AuthCard
      title={choice ? `Create your account to\u00a0get\u00a0${planName(choice)}` : "Create your account"}
      sub={choice ? NEXT_STEP : `${FREE_CREDITS} free credits every month: ${FREE_COVERS}. No card needed.`}
      aside={choice && <PlanSummary choice={choice} onChange={onPlan} />}
    >
      <Providers onPick={(p) => { setProvider(p); setErrors({}); }} />
      <form className="auth-form" noValidate onSubmit={submit}>
        <Field
          id="signup-email" label="Email" type="email" autoComplete="email"
          value={email} error={errors.email}
          onChange={(v) => { setEmail(v); setErrors({ ...errors, email: undefined }); }}
        />
        <Field
          id="signup-password" label="Password" type="password" autoComplete="new-password"
          value={password} error={errors.password} hint={`At least ${MIN_PASSWORD} characters`} met={password.length >= MIN_PASSWORD}
          onChange={(v) => { setPassword(v); setErrors({ ...errors, password: undefined }); }}
        />
        <Checkbox checked={terms} onChange={changeTerms} error={errors.terms}>{TERMS}</Checkbox>
        <button type="submit" className="auth-btn">{choice ? "Continue to payment" : "Create account"}</button>
      </form>
      <p className="auth-alt">Already have an account? <a href={loginHref}>Log in</a></p>
    </AuthCard>
  );
}

function AuthPage({ mode, choice }: { mode: "login" | "signup"; choice: PlanChoice | null }) {
  return (
    <AuthLayout pitch={!choice}>
      {mode === "login" ? <LoginForm choice={choice} /> : <SignupForm choice={choice} />}
    </AuthLayout>
  );
}

export default AuthPage;
