import React, { useState } from "react";
import { Link } from "react-router";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import { forgotPassword } from "../../../services/AuthServices";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const { showLoader, hideLoader } = useLoader();
  const { showAlert } = useAlert();

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValid) return;

    showLoader();

    try {
      const response = await forgotPassword("password", email.trim().toLowerCase());

      if (response?.success) {
        showAlert({
          type: "success",
          message: response.success || "Password reset instructions have been sent to your email.",
        });
      } else {
        showAlert({
          type: "failed",
          message: response?.error || "Unable to process your request. Please try again.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error.response?.data?.message ||
          error.message ||
          "An error occurred while requesting a password reset.",
      });
    } finally {
      hideLoader();
    }
  };

  return (
    <section className="forgot-page">
      <div className="forgot-container">

        <div className="forgot-brand">
          <div className="brand-symbol">C</div>
          <span>city<span>bank</span></span>
        </div>

        <div className="forgot-content">

          <div className="forgot-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M12 15V17M7 10V7.5C7 4.74 9.24 2.5 12 2.5C14.76 2.5 17 4.74 17 7.5V10"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <rect
                x="4"
                y="10"
                width="16"
                height="11"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>
          </div>

          <span className="forgot-eyebrow">ACCOUNT RECOVERY</span>

          <h1>Forgot your password?</h1>

          <p className="forgot-description">
            Don't worry, it happens. Enter the email address associated
            with your account and we'll send you instructions to reset
            your password.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="recovery-email">Email address</label>

            <div className="forgot-input">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M4 7L12 13L20 7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>

              <input
                id="recovery-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={!isValid}
              className="forgot-submit"
            >
              Send reset instructions
              <span>→</span>
            </button>
          </form>

          <div className="forgot-back">
            <Link to="/login/">
              <span>←</span> Back to sign in
            </Link>
          </div>
        </div>

        <div className="forgot-footer">
          <span>© 2026 City Bank. All rights reserved.</span>
          <span>Secure banking experience</span>
        </div>

      </div>
    </section>
  );
};

export default ForgotPassword;