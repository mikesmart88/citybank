
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../../contexts/AuthContext";

const CityLogin = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValid = email.trim() && password.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || loading) return;

    setError("");
    setLoading(true);

    try {
      const response = await login(email.trim().toLowerCase(), password);

      if (response?.error) {
        setError(response.error);
        return;
      }

      if (response?.verify) {
        localStorage.setItem("email", response.verify);
        navigate("/security/email/verification/");
        return;
      }

      if (response?.success) {
        navigate("/dashboard");
        return;
      }

      setError("Unable to sign in. Please try again.");
    } catch (err) {
      setError(
        err?.response?.data?.error ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="city-login">

      <div className="login-brand">
        <Link to="/" className="city-wordmark">
          CITY<span>BANK</span>
          <span className="brand-dot">.</span>
        </Link>

        <span className="brand-caption">
          BANKING WITHOUT BOUNDARIES
        </span>
      </div>

      <section className="login-content">

        <div className="login-heading">
          <span className="login-eyebrow">
            WELCOME BACK
          </span>

          <h1>
            Your finances,
            <br />
            <span>within reach.</span>
          </h1>

          <p>
            Sign in to your City Bank account and
            experience banking without boundaries.
          </p>
        </div>

        <form className="city-login-form" onSubmit={handleSubmit}>

          <div className="login-field">
            <label htmlFor="city-email">Email address</label>
            <input
              id="city-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="login-field">
            <div className="password-label">
              <label htmlFor="city-password">Password</label>
              <Link to="/password/forgotten/">
                Forgot password?
              </Link>
            </div>

            <input
              id="city-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="city-login-button"
            disabled={!isValid || loading}
          >
            {loading ? "Signing in..." : "Sign in"}
            {!loading && <span>↗</span>}
          </button>

        </form>

        <div className="login-register">
          <span>New to City Bank?</span>
          <Link to="/create-account/">Create an account</Link>
        </div>

      </section>

      <div className="login-footer">
        <span>© {new Date().getFullYear()} City Bank</span>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <span>Secure Banking</span>
        </div>
      </div>

    </main>
  );
};

export default CityLogin