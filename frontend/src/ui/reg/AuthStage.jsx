import "./auth.css";
import "./auth-stage.css";

export default function AuthStage({ pageClass, titleId, children }) {
  return (
    <>
      <a className="skip-link auth-skip-link" href="#main">Skip to content</a>
      <main id="main" className={pageClass} tabIndex={-1}>
        <section className="auth-stage hero" aria-labelledby={titleId}>
          <div className="auth-ocean" aria-hidden="true" />
          <p className="auth-credit">DevsOnBevs</p>
          {children}
          <div className="auth-palms auth-palms-left" aria-hidden="true" />
          <div className="auth-palms auth-palms-right" aria-hidden="true" />
        </section>
      </main>
    </>
  );
}
