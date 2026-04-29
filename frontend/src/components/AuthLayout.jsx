import { Link } from "react-router-dom";

function AuthLayout({
  mode,
  title,
  subtitle,
  badge,
  errorMessage,
  successMessage,
  isLoading,
  children,
}) {
  const isSignup = mode === "signup";

  return (
    <div className="auth-shell">
      <section className="auth-showcase">
        <div className="auth-showcase-inner">
          <button type="button" className="counter">
            {badge}
          </button>

          <div id="center">
            <div className="hero" aria-hidden="true">
              <div className="base" />
              <div className="framework" />
              <div className="vite" />
            </div>

            <div className="showcase-copy">
              <p className="eyebrow">MERN Authentication</p>
              <h2>Clean account access with a more polished first impression.</h2>
              <p>
                Keep the existing auth flow, while giving users a calmer and more
                structured onboarding experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <p className="auth-kicker">{isSignup ? "Create your profile" : "Welcome back"}</p>
          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>

          {errorMessage && <div className="message error-message">{errorMessage}</div>}
          {successMessage && <div className="message success-message">{successMessage}</div>}

          {children}

          <p className="auth-link-text">
            {isSignup ? "Already have an account? " : "New user? "}
            <Link to={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Sign In" : "Create an account"}
            </Link>
          </p>

          <p className="auth-status">
            {isLoading ? "Submitting your details..." : "Ready when you are."}
          </p>
        </div>
      </section>
    </div>
  );
}

export default AuthLayout;
