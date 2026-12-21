import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext/AuthContext";
import "../../styles/auth.css";
export default function AuthForm({ mode = "login" }) {
  const signup = mode === "register";
  const { authConfigured, loading, user, login, register, logout } = useAuth();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [message, setMessage] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (busy || !authConfigured) return;
    setError("");
    setMessage("");
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password"));
    if (signup && password !== form.get("confirm")) {
      setError("Passwords do not match.");
      return;
    }
    if (signup && String(form.get("name")).trim().length < 2) {
      setError("Enter a name with at least two characters.");
      return;
    }
    setBusy(true);
    try {
      if (signup) {
        await register(
          String(form.get("name")),
          String(form.get("email")),
          password,
        );
        setMessage(
          "If this address can be registered, check your inbox for a confirmation email.",
        );
      } else {
        await login(String(form.get("email")), password);
        navigate("/Menu", { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="auth-page">
      <div className="auth-pastry-decor" aria-hidden="true">
        <img
          className="auth-floating-pastry pastry-one"
          src="/images/menu/trianon.png"
          alt=""
        />
        <img
          className="auth-floating-pastry pastry-two"
          src="/images/menu/magnum-white.png"
          alt=""
        />
        <img
          className="auth-floating-pastry pastry-three"
          src="/images/menu/dulcey-mangue-passion.png"
          alt=""
        />
        <img
          className="auth-floating-pastry pastry-four"
          src="/images/menu/mystere-chocolat.png"
          alt=""
        />
        <span className="auth-decor-ring ring-one" />
        <span className="auth-decor-ring ring-two" />
      </div>
      <div className="auth-shell">
        <div className="auth-panel">
          <nav className="auth-tabs" aria-label="Account">
            <Link to="/login" aria-current={!signup ? "page" : undefined}>
              Login
            </Link>
            <Link to="/register" aria-current={signup ? "page" : undefined}>
              Register
            </Link>
          </nav>
          <h1>{signup ? "Create your account" : "Welcome back"}</h1>
          <p>
            {signup
              ? "Sign up to create your account."
              : "Please log in to your account."}
          </p>
          {!authConfigured && (
            <div className="auth-notice" role="status">
              Accounts are not enabled on this prototype yet. You can browse the
              menu and use the cart without an account. Login details are not
              submitted.
            </div>
          )}
          {loading ? (
            <p role="status">Checking your session…</p>
          ) : user ? (
            <div>
              <p>You are logged in.</p>
              <Link className="luca-button" to="/Menu">
                Explore the Menu
              </Link>
              <button
                className="luca-button secondary"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await logout();
                  } catch (e) {
                    setError(e.message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                Log out
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <fieldset disabled={!authConfigured || busy || Boolean(message)}>
                {signup && (
                  <label htmlFor="account-name">
                    Full Name
                    <input
                      id="account-name"
                      name="name"
                      autoComplete="name"
                      minLength={2}
                      maxLength={60}
                      required
                    />
                  </label>
                )}
                <label htmlFor="account-email">
                  Email
                  <input
                    id="account-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
                <label htmlFor="account-password">
                  Password
                  <div className="password-field">
                    <input
                      id="account-password"
                      name="password"
                      type={visible ? "text" : "password"}
                      autoComplete={
                        signup ? "new-password" : "current-password"
                      }
                      minLength={signup ? 15 : 1}
                      maxLength={128}
                      aria-describedby={signup ? "password-help" : undefined}
                      required
                    />
                    <button
                      type="button"
                      aria-label={visible ? "Hide password" : "Show password"}
                      aria-pressed={visible}
                      onClick={() => setVisible(!visible)}
                    >
                      {visible ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>
                {signup && (
                  <>
                    <small id="password-help">
                      15–128 characters. You can use a passphrase.
                    </small>
                    <label htmlFor="account-confirm">
                      Confirm Password
                      <input
                        id="account-confirm"
                        name="confirm"
                        type={visible ? "text" : "password"}
                        autoComplete="new-password"
                        maxLength={128}
                        required
                      />
                    </label>
                  </>
                )}
                <button type="submit" className="luca-button">
                  {busy ? "Please wait…" : signup ? "Sign Up" : "Login"}
                </button>
              </fieldset>
            </form>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="auth-notice" role="status">
              {message}
            </p>
          )}
          <p className="auth-small">
            {signup ? "Already have an account?" : "Don’t have an account?"}{" "}
            <Link to={signup ? "/login" : "/register"}>
              {signup ? "Login" : "Register"}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
