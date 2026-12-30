import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import logoBlack from "../assets/integrito-mark-black.svg";
import logoWhite from "../assets/integrito-mark-white.svg";
import SpiralBackground from "../components/SpiralBackground";
import { BRAND_LEDE, BRAND_TITLE, TOOLS } from "../data/brand";
import { PAGE_HASH } from "../page";
import { getCurrentTheme } from "../theme";
import "../sections/Hero.css";
import "./AuthPage.css";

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
    <svg width="18" height="18" viewBox="0 0 21 21" aria-hidden="true">
      <path fill="#F25022" d="M0 0h10v10H0z" />
      <path fill="#7FBA00" d="M11 0h10v10H11z" />
      <path fill="#00A4EF" d="M0 11h10v10H0z" />
      <path fill="#FFB900" d="M11 11h10v10H11z" />
    </svg>
  ),
};

/** Pages that do not exist yet: the link is in place but goes nowhere. */
const stay = (e: MouseEvent) => e.preventDefault();

function emailError(email: string): string | undefined {
  if (!email.trim()) return "Enter your email.";
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Check the email, it looks incomplete.";
}

function Field({
  id, label, type, autoComplete, value, onChange, error, hint, aside,
}: {
  id: string;
  label: string;
  type: "email" | "password";
  autoComplete: string;
  value: string;
  onChange: (value: string) => void;
  error?: ReactNode;
  hint?: string;
  aside?: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  const note = error || hint;
  return (
    <div className="auth-field">
      <div className="auth-field__top">
        <label htmlFor={id}>{label}</label>
        {aside}
      </div>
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
        <p id={`${id}-note`} className={`auth-note${error ? " is-error" : ""}`} role={error ? "alert" : undefined}>
          {note}
        </p>
      )}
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

function Card({ title, sub, focus = false, children }: { title: string; sub?: ReactNode; focus?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  /* A new step replaces the form, so keyboard and screen reader users are taken to its title */
  useEffect(() => {
    if (!focus) return;
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [focus]);
  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <h1 id="auth-title" ref={ref} tabIndex={-1} className="auth-card__title">{title}</h1>
      {sub && <p className="auth-card__sub">{sub}</p>}
      <div className="auth-card__body">{children}</div>
    </section>
  );
}

/** The cabinet is not in this prototype yet, so both flows end here and lead back to the detector. */
function Done({ title, sub }: { title: string; sub: string }) {
  return (
    <Card title={title} sub={sub} focus>
      <a className="auth-btn" href={PAGE_HASH.text}>Check your text</a>
      <p className="auth-note auth-card__demo">This is a demo. Nothing you typed was sent or saved.</p>
    </Card>
  );
}

/** Moves to the first field with an error once the errors are on the page. */
function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keep, setKeep] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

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
    else setDone(true);
  };

  return (
    <Card title="Log in">
      <Providers onPick={() => setDone(true)} />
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
        <button type="submit" className="auth-btn">Log in</button>
      </form>
      <p className="auth-alt">No account yet? <a href={PAGE_HASH.signup}>Sign up</a></p>
    </Card>
  );
}

function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [provider, setProvider] = useState<Provider | null>(null);
  const [done, setDone] = useState(false);

  if (done) return <Done title="Your account is created" sub="You have 15 free credits every month." />;

  const termsError = terms ? undefined : "Agree to continue.";
  const changeTerms = (v: boolean) => {
    setTerms(v);
    setErrors({ ...errors, terms: undefined });
  };

  /* First visit with Google or Microsoft: only the terms are left to accept */
  if (provider) {
    return (
      <Card key={provider} title="One last step" sub={`We will create your account with ${provider}.`} focus>
        <form
          className="auth-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setErrors({ terms: termsError });
            if (termsError) focusFirstError(e.currentTarget);
            else setDone(true);
          }}
        >
          <div className="auth-who">
            {PROVIDER_ICON[provider]}
            <p><strong>Anna Kovalenko</strong><br />{DEMO_EMAIL}</p>
          </div>
          <Checkbox checked={terms} onChange={changeTerms} error={errors.terms}>{TERMS}</Checkbox>
          <button type="submit" className="auth-btn">Create account</button>
        </form>
        <button
          type="button"
          className="auth-link auth-link--center"
          onClick={() => { setProvider(null); setErrors({}); }}
        >
          Use another account
        </button>
      </Card>
    );
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const taken = email.trim().toLowerCase() === DEMO_EMAIL;
    const next: Errors = {
      email: taken
        ? <>This email already has an account. <a href={PAGE_HASH.login}>Log in</a></>
        : emailError(email),
      password: password.length < MIN_PASSWORD ? `Too short. Use at least ${MIN_PASSWORD} characters.` : undefined,
      terms: termsError,
    };
    setErrors(next);
    if (next.email || next.password || next.terms) focusFirstError(e.currentTarget);
    else setDone(true);
  };

  return (
    <Card title="Create your account" sub="15 free credits every month, no card needed.">
      <Providers onPick={(p) => { setProvider(p); setErrors({}); }} />
      <form className="auth-form" noValidate onSubmit={submit}>
        <Field
          id="signup-email" label="Email" type="email" autoComplete="email"
          value={email} error={errors.email}
          onChange={(v) => { setEmail(v); setErrors({ ...errors, email: undefined }); }}
        />
        <Field
          id="signup-password" label="Password" type="password" autoComplete="new-password"
          value={password} error={errors.password} hint={`At least ${MIN_PASSWORD} characters`}
          onChange={(v) => { setPassword(v); setErrors({ ...errors, password: undefined }); }}
        />
        <Checkbox checked={terms} onChange={changeTerms} error={errors.terms}>{TERMS}</Checkbox>
        <button type="submit" className="auth-btn">Create account</button>
      </form>
      <p className="auth-alt">Already have an account? <a href={PAGE_HASH.login}>Log in</a></p>
    </Card>
  );
}

function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const [dark, setDark] = useState(() => getCurrentTheme() === "dark");
  useEffect(() => {
    const sync = () => setDark(getCurrentTheme() === "dark");
    window.addEventListener("integrito-theme", sync);
    return () => window.removeEventListener("integrito-theme", sync);
  }, []);

  return (
    <div className="auth">
      <SpiralBackground />
      <header className="auth__header">
        <a href={PAGE_HASH.text} aria-label="Integrito home">
          <img src={dark ? logoWhite : logoBlack} alt="integrito" width={185} height={38} />
        </a>
      </header>
      <main className="auth__main">
        {/* The brand block's copy in the landing's left column; hidden on small screens */}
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
        {mode === "login" ? <LoginForm /> : <SignupForm />}
      </main>
      <footer className="auth__footer">
        {["Terms", "Privacy", "Refund policy"].map((label) => (
          <a key={label} href="#top" onClick={stay}>{label}</a>
        ))}
      </footer>
    </div>
  );
}

export default AuthPage;
