
import { useState } from "react";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import { ChangePassword } from "../../../services/AuthServices";
import BackButton from "../../../Components/Buttons/BackButton";

export default function PasswordSetting() {
  const [oldpassword, setOldpassword] = useState("");
  const [password, setPassword] = useState("");
  const [confpassword, setConfPassword] = useState("");

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { showLoader, hideLoader } = useLoader();
  const { showAlert } = useAlert();

  const isValid =
    oldpassword.trim().length >= 8 &&
    password.length >= 8 &&
    confpassword === password &&
    password !== oldpassword &&
    !submitting;

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!isValid) return;

    if (password !== confpassword) {
      showAlert({
        type: "failed",
        message: "Your new password and confirmation do not match.",
      });
      return;
    }

    if (password === oldpassword) {
      showAlert({
        type: "failed",
        message: "Your new password must be different from your old password.",
      });
      return;
    }

    setSubmitting(true);
    showLoader();

    try {
      const formData = new FormData();

      formData.append("old_password", oldpassword);
      formData.append("new_password", password);
      formData.append("confirm_password", confpassword);

      const response = await ChangePassword(formData);
      const data = response?.data || response;

      if (data?.success) {
        showAlert({
          type: "success",
          message: data?.message || "Your password has been updated successfully.",
        });

        setOldpassword("");
        setPassword("");
        setConfPassword("");
      } else {
        showAlert({
          type: "failed",
          message:
            data?.message ||
            "Your password could not be changed. Please check your details.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "An error occurred while changing your password.",
      });
    } finally {
      hideLoader();
      setSubmitting(false);
    }
  };

  const passwordStrength = () => {
    if (!password) return { label: "", level: 0 };

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { label: "Weak", level: 1 };
    if (score <= 3) return { label: "Fair", level: 2 };
    if (score === 4) return { label: "Good", level: 3 };

    return { label: "Strong", level: 4 };
  };

  const strength = passwordStrength();

  return (
    <main className="city-dashboard-main city-password-page">
      <div className="city-password-header">
        <BackButton />

        <div>
          <span className="city-password-eyebrow">
            ACCOUNT SECURITY
          </span>
          <h2>Change Password</h2>
          <p>
            Keep your City Bank account secure by regularly updating
            your password.
          </p>
        </div>
      </div>

      <div className="city-password-layout">
        <section className="city-password-form-card">
          <div className="city-password-card-heading">
            <div className="city-password-heading-icon">
              <i className="ri-lock-password-line" />
            </div>

            <div>
              <h3>Update your password</h3>
              <p>
                Enter your current password and choose a new one.
              </p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange}>
            <div className="city-password-field">
              <label htmlFor="old-password">Current password</label>

              <div className="city-password-input-wrap">
                <i className="ri-lock-line field-icon" />

                <input
                  id="old-password"
                  type={showOldPassword ? "text" : "password"}
                  value={oldpassword}
                  onChange={(e) => setOldpassword(e.target.value)}
                  placeholder="Enter your current password"
                  autoComplete="current-password"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="city-password-visibility"
                  onClick={() => setShowOldPassword(!showOldPassword)}
                  aria-label={showOldPassword ? "Hide password" : "Show password"}
                >
                  <i className={showOldPassword ? "ri-eye-off-line" : "ri-eye-line"} />
                </button>
              </div>
            </div>

            <div className="city-password-divider" />

            <div className="city-password-field">
              <label htmlFor="new-password">New password</label>

              <div className="city-password-input-wrap">
                <i className="ri-lock-password-line field-icon" />

                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a new password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="city-password-visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} />
                </button>
              </div>

              {password && (
                <div className="city-password-strength">
                  <div className="city-password-strength-bars">
                    {[1, 2, 3, 4].map((level) => (
                      <span
                        key={level}
                        className={level <= strength.level ? `active level-${strength.level}` : ""}
                      />
                    ))}
                  </div>

                  <span>
                    Password strength: <strong>{strength.label}</strong>
                  </span>
                </div>
              )}

              <small>
                Use at least 8 characters. A combination of letters,
                numbers and symbols is recommended.
              </small>
            </div>

            <div className="city-password-field">
              <label htmlFor="confirm-password">Confirm new password</label>

              <div className="city-password-input-wrap">
                <i className="ri-shield-keyhole-line field-icon" />

                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confpassword}
                  onChange={(e) => setConfPassword(e.target.value)}
                  placeholder="Re-enter your new password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="city-password-visibility"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  <i
                    className={
                      showConfirmPassword ? "ri-eye-off-line" : "ri-eye-line"
                    }
                  />
                </button>
              </div>

              {confpassword && (
                <small className={confpassword === password ? "match" : "no-match"}>
                  <i
                    className={
                      confpassword === password
                        ? "ri-check-circle-line"
                        : "ri-error-warning-line"
                    }
                  />
                  {confpassword === password
                    ? "Passwords match"
                    : "Passwords do not match"}
                </small>
              )}
            </div>

            <div className="city-password-security-note">
              <i className="ri-shield-check-line" />

              <div>
                <strong>Protect your account</strong>
                <p>
                  Never share your password with anyone. City Bank will
                  never ask you to disclose your password through email
                  or phone.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="city-password-submit"
              disabled={!isValid}
            >
              {submitting ? "Updating password..." : "Update password"}
              {!submitting && <i className="ri-arrow-right-line" />}
            </button>
          </form>
        </section>

        <aside className="city-password-side">
          <div className="city-password-side-icon">
            <i className="ri-shield-keyhole-line" />
          </div>

          <span>YOUR SECURITY MATTERS</span>

          <h3>A stronger password means stronger protection.</h3>

          <p>
            Keep your banking information safe with a password that
            is difficult to guess and unique to your City Bank account.
          </p>

          <div className="city-password-tips">
            <div>
              <i className="ri-check-line" />
              At least 8 characters
            </div>

            <div>
              <i className="ri-check-line" />
              Mix uppercase and lowercase letters
            </div>

            <div>
              <i className="ri-check-line" />
              Include numbers and symbols
            </div>

            <div>
              <i className="ri-check-line" />
              Avoid easily guessed information
            </div>
          </div>

          <div className="city-password-side-footer">
            <i className="ri-lock-2-line" />
            Secure banking. Greater peace of mind.
          </div>
        </aside>
      </div>
    </main>
  );
}
