import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import { Resetpassword } from "../../../services/AuthServices";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { showLoader, hideLoader } = useLoader();
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const { token } = useParams();

  const isValid =
    password.length >= 8 &&
    confPassword.length > 0 &&
    password === confPassword;

  const passwordsMatch =
    confPassword.length > 0 && password === confPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValid) return;

    showLoader();

    try {
      const response = await Resetpassword(password, token);

      if (response?.success) {
        showAlert({
          type: "success",
          message: response.success || "Your password has been reset successfully.",
        });

        navigate("/login/");
      } else {
        showAlert({
          type: "failed",
          message: response?.error || "Unable to reset your password. Please try again.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "An error occurred while resetting your password.",
      });
    } finally {
      hideLoader();
    }
  };

  return (
    <section className="reset-page">
      <div className="reset-container">

        <div className="reset-brand">
          <div className="brand-symbol">C</div>
          <span>city<span>bank</span></span>
        </div>

        <div className="reset-content">

          <div className="reset-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="4" y="10" width="16" height="11" rx="2.5"
                stroke="currentColor" strokeWidth="1.7" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3"
                stroke="currentColor" strokeWidth="1.7"
                strokeLinecap="round" />
              <path d="M12 14v3"
                stroke="currentColor" strokeWidth="1.7"
                strokeLinecap="round" />
            </svg>
          </div>

          <span className="reset-eyebrow">ACCOUNT SECURITY</span>

          <h1>Create a new password</h1>

          <p className="reset-description">
            Choose a strong password to secure your City Bank account.
            Make sure it's something you haven't used before.
          </p>

          <form onSubmit={handleSubmit}>

            <label htmlFor="new-password">New password</label>

            <div className="reset-input">
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <div className="password-hint">
              <span className={password.length >= 8 ? "valid" : ""}>
                <span className="hint-dot" />
                At least 8 characters
              </span>
            </div>

            <label htmlFor="confirm-password">Confirm new password</label>

            <div className={`reset-input ${confPassword && !passwordsMatch ? "input-error" : ""}`}>
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter your new password"
                value={confPassword}
                onChange={(e) => setConfPassword(e.target.value)}
                required
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? "Hide" : "Show"}
              </button>
            </div>

            {confPassword && (
              <p className={`match-message ${passwordsMatch ? "matched" : ""}`}>
                {passwordsMatch
                  ? "Passwords match"
                  : "Passwords do not match"}
              </p>
            )}

            <button
              type="submit"
              className="reset-submit"
              disabled={!isValid}
            >
              Reset password
              <span>→</span>
            </button>

          </form>

          <div className="reset-back">
            <Link to="/login/">
              <span>←</span> Back to sign in
            </Link>
          </div>

        </div>

        <div className="reset-footer">
          <span>© 2026 City Bank. All rights reserved.</span>
          <span>Secure banking experience</span>
        </div>

      </div>
    </section>
  );
};

export default ResetPassword;