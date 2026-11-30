import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveAccount } from "./accountSession.js";
import { dashboardPathForRole } from "./accountFactory.js";
import IslesWordmark from "../brand/IslesWordmark.jsx";
import AuthStage from "./AuthStage.jsx";
import "./login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { document.title = "Log in · Little Isles"; }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const account = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(account.error || "Email or password is incorrect.");
        return;
      }
      saveAccount(account);
      navigate(dashboardPathForRole(account.role));
    } catch {
      setError("Login is temporarily unavailable. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthStage pageClass="login-page" titleId="login-title">
    <div className="login-oval">
      <div className="login-content">
        <div className="login-brand">
          <p><IslesWordmark /></p>
          <p className="login-description">Discover grocers, markets, and bodegas in simulated Montréal.</p>
        </div>
        <h1 id="login-title">Log in</h1>
        <form className="account-form" onSubmit={handleSubmit}>
          {error && <div className="form-alert" role="alert">{error}</div>}
          <label className="field" htmlFor="login-email">
            <span>Email</span>
            <input id="login-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="field" htmlFor="login-password">
            <span>Password</span>
            <input id="login-password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <button className="button-primary" type="submit" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
        </form>
        <Link className="auth-link login-register" to="/register">Create an account</Link>
      </div>
    </div>
    </AuthStage>
  );
}
