import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import { CreateNewuser } from "../../../services/AuthServices";

const CreateAccount = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { showLoader, hideLoader } = useLoader();

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fname: "",
    midname: "",
    lname: "",
    gender: "",
    phone: "",
    country: "",
    email: "",
    refcode: "",
    password: "",
    confirmPassword: "",
    pin: "",
    confirmPin: "",
    agree: false,
  });

  const updateField = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const nextStep = (e) => {
    e.preventDefault();

    if (step === 1) {
      if (
        !formData.fname.trim() ||
        !formData.lname.trim() ||
        !formData.gender
      ) {
        showAlert({
          type: "failed",
          message: "Please complete your personal details.",
        });
        return;
      }
    }

    if (step === 2) {
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) ||
    !formData.phone.trim() ||
    !formData.country.trim()
  ) {
    showAlert({
      type: "failed",
      message: "Please complete your contact information.",
    });
    return;
  }
}

    setStep((prev) => Math.min(prev + 1, 3));
  };

  const previousStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      return showAlert({
        type: "failed",
        message: "Your password must contain at least 8 characters.",
      });
    }

    if (formData.password !== formData.confirmPassword) {
      return showAlert({
        type: "failed",
        message: "Your passwords do not match.",
      });
    }

    if (!/^\d{4,6}$/.test(formData.pin)) {
      return showAlert({
        type: "failed",
        message: "Your transaction PIN must contain 4 to 6 digits.",
      });
    }

    if (formData.pin !== formData.confirmPin) {
      return showAlert({
        type: "failed",
        message: "Your transaction PINs do not match.",
      });
    }

    if (!formData.agree) {
      return showAlert({
        type: "failed",
        message: "Please accept the Terms and Conditions.",
      });
    }

    const country = formData.country.trim();

if (!country) {
  return showAlert({
    type: "failed",
    message: "Please enter your country.",
  });
}

    const payload = new FormData();

    payload.append("country", country);
    payload.append("first_name", formData.fname.trim());
    payload.append("last_name", formData.lname.trim());
    payload.append("middleName", formData.midname.trim());
    payload.append("gender", formData.gender);
    payload.append("phoneNumber", formData.phone.trim());
    payload.append("email", formData.email.trim().toLowerCase());
    payload.append("refCode", formData.refcode.trim());
    payload.append("password", formData.password);
    payload.append("transactionPin", formData.pin);

    try {
      setSubmitting(true);
      showLoader();

      const response = await CreateNewuser(payload);

      if (response?.success) {
        showAlert({
          type: "success",
          message: response.success,
        });

        navigate("/login/");
      } else {
        showAlert({
          type: "failed",
          message: response?.error || "Unable to create your account.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "An error occurred while creating your account.",
      });
    } finally {
      hideLoader();
      setSubmitting(false);
    }
  };

  const progress = (step / 3) * 100;

  return (
    <section className="create-account-page">
      <div className="create-account-wrapper">
        <div className="create-account-brand">
          <div className="brand-symbol">C</div>
          <span>
            city<span>bank</span>
          </span>
        </div>

        <div className="create-account-card">
          <div className="account-heading">
            <span className="account-eyebrow">WELCOME TO CITY BANK</span>
            <h1>Create your account</h1>
            <p>
              Open your account in a few simple steps and experience smarter
              banking.
            </p>
          </div>

          <div className="account-progress">
            <div className="progress-top">
              <span>Registration progress</span>
              <span>Step {step} of 3</span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="step-labels">
              <span className={step >= 1 ? "active" : ""}>Personal</span>
              <span className={step >= 2 ? "active" : ""}>Contact</span>
              <span className={step >= 3 ? "active" : ""}>Security</span>
            </div>
          </div>

          <form onSubmit={step === 3 ? handleSubmit : nextStep}>
            {/* STEP ONE: PERSONAL DETAILS */}

            {step === 1 && (
              <div className="account-step">
                <div className="step-intro">
                  <h2>Personal information</h2>
                  <p>Let's get to know you better.</p>
                </div>

                <div className="account-fields two-columns">
                  <div className="account-field">
                    <label>
                      First name <span>*</span>
                    </label>
                    <input
                      type="text"
                      name="fname"
                      value={formData.fname}
                      onChange={updateField}
                      placeholder="Enter first name"
                      autoComplete="given-name"
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label>
                      Last name <span>*</span>
                    </label>
                    <input
                      type="text"
                      name="lname"
                      value={formData.lname}
                      onChange={updateField}
                      placeholder="Enter last name"
                      autoComplete="family-name"
                      required
                    />
                  </div>

                  <div className="account-field full-field">
                    <label>Middle name</label>
                    <input
                      type="text"
                      name="midname"
                      value={formData.midname}
                      onChange={updateField}
                      placeholder="Enter middle name (optional)"
                    />
                  </div>

                  <div className="account-field full-field">
                    <label>
                      Gender <span>*</span>
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={updateField}
                      required
                    >
                      <option value="">Select your gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP TWO: CONTACT DETAILS */}

            {step === 2 && (
              <div className="account-step">
                <div className="step-intro">
                  <h2>Contact information</h2>
                  <p>Provide your details so we can stay connected.</p>
                </div>

                <div className="account-fields">
                  <div className="account-field">
                    <label>
                      Email address <span>*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={updateField}
                      placeholder="name@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label>
                      Phone number <span>*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={updateField}
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label htmlFor="country">
                      Country of residence <span>*</span>
                    </label>

                    <input
                      type="text"
                      id="country"
                      name="country"
                      placeholder="Enter your country"
                      value={formData.country}
                      onChange={updateField}
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label>Referral code</label>
                    <input
                      type="text"
                      name="refcode"
                      value={formData.refcode}
                      onChange={updateField}
                      placeholder="Enter referral code (optional)"
                    />
                  </div>

                  <div className="country-selected">
                    <div className="country-selected-icon">✓</div>
                    <div>
                      <span>Selected country</span>
                      <strong>
                        {localStorage.getItem("country") || "Not selected"}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP THREE: ACCOUNT SECURITY */}

            {step === 3 && (
              <div className="account-step">
                <div className="step-intro">
                  <h2>Secure your account</h2>
                  <p>Create your login password and transaction PIN.</p>
                </div>

                <div className="account-fields">
                  <div className="account-field">
                    <label>
                      Password <span>*</span>
                    </label>
                    <div className="account-input-action">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={updateField}
                        placeholder="Create a password"
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                    <small>Use at least 8 characters.</small>
                  </div>

                  <div className="account-field">
                    <label>
                      Confirm password <span>*</span>
                    </label>
                    <div className="account-input-action">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={updateField}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? "Hide" : "Show"}
                      </button>
                    </div>

                    {formData.confirmPassword && (
                      <small
                        className={
                          formData.password === formData.confirmPassword
                            ? "field-success"
                            : "field-error"
                        }
                      >
                        {formData.password === formData.confirmPassword
                          ? "Passwords match"
                          : "Passwords do not match"}
                      </small>
                    )}
                  </div>

                  <div className="security-divider">
                    <span>TRANSACTION SECURITY</span>
                  </div>

                  <div className="account-fields two-columns">
                    <div className="account-field">
                      <label>
                        Transaction PIN <span>*</span>
                      </label>
                      <div className="account-input-action">
                        <input
                          type={showPin ? "text" : "password"}
                          name="pin"
                          value={formData.pin}
                          onChange={updateField}
                          placeholder="4–6 digits"
                          inputMode="numeric"
                          maxLength={6}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPin(!showPin)}
                        >
                          {showPin ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>

                    <div className="account-field">
                      <label>
                        Confirm PIN <span>*</span>
                      </label>
                      <div className="account-input-action">
                        <input
                          type={showConfirmPin ? "text" : "password"}
                          name="confirmPin"
                          value={formData.confirmPin}
                          onChange={updateField}
                          placeholder="Confirm PIN"
                          inputMode="numeric"
                          maxLength={6}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPin(!showConfirmPin)}
                        >
                          {showConfirmPin ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <label className="terms-checkbox">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={formData.agree}
                      onChange={updateField}
                    />
                    <span>
                      I agree to the{" "}
                      <Link to="/terms/">Terms and Conditions</Link> and{" "}
                      <Link to="/privacy/">Privacy Policy</Link>.
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* NAVIGATION BUTTONS */}

            <div className="account-actions">
              {step > 1 && (
                <button
                  type="button"
                  className="account-back"
                  onClick={previousStep}
                >
                  ← Back
                </button>
              )}

              {step < 3 ? (
                <button type="submit" className="account-next">
                  Continue <span>→</span>
                </button>
              ) : (
                <button
                  type="submit"
                  className="account-next"
                  disabled={submitting}
                >
                  Create account <span>→</span>
                </button>
              )}
            </div>
          </form>

          <div className="account-login">
            Already have an account?
            <Link to="/login/">Sign in</Link>
          </div>
        </div>

        <div className="account-footer">
          <span>© 2026 City Bank. All rights reserved.</span>
          <span>Secure banking experience</span>
        </div>
      </div>
    </section>
  );
};

export default CreateAccount;
