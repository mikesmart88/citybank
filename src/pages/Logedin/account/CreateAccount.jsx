import { useState } from "react";
import { useNavigate } from "react-router";
import Icon from "../../../Components/Icons/Icon";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import currencies from "../../../assets/currencies.json";
import { createAccount } from "../../../services/AccountServices"

export default function CreateNewAccount() {
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();
  const { showAlert } = useAlert();

  const [currencyName, setCurrencyName] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");
  const [sign, setSign] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const selectedCurrency = currencies.find(
    (currency) => currency.value === currencyName
  );

  const isValid =
    currencyName.trim() !== "" &&
    password.trim() !== "" &&
    country.trim() !== "" &&
    sign.trim() !== "";

  const handleCurrencyChange = (value) => {
    const selected = currencies.find(
      (currency) => currency.value === value
    );

    setCurrencyName(selected?.value || "");
    setCountry(selected?.country || "");
    setSign(selected?.sign || "");
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();

    if (!isValid) return;

    showLoader();

    try {
      const formData = new FormData();

      // Same API fields as your original CreateAccount page
      formData.append("country", country);
      formData.append("currencyName", currencyName);
      formData.append("currencycode", sign);
      formData.append("password", password);

      const data = await createAccount(formData);

      if (data?.success) {
        showAlert({
          type: "success",
          message:
            typeof data.success === "string"
              ? data.success
              : "Your account has been created successfully.",
        });

        navigate("/accounts/");
      } else {
        showAlert({
          type: "failed",
          message:
            data?.message || "Unable to create your account. Please try again.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "An error occurred while creating your account.",
      });
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="city-create-account">
      <div className="city-create-account-top">
        <button
          type="button"
          className="city-back-button"
          onClick={() => navigate(-1)}
        >
          <Icon name="LuArrowLeft" />
        </button>

        <div className="city-create-brand">
          <div className="city-brand-symbol">C</div>
          <span>CITY BANK</span>
        </div>
      </div>

      <main className="city-create-content">
        <section className="city-create-intro">
          <span className="city-create-eyebrow">
            <Icon name="LuWallet" />
            ACCOUNT SERVICES
          </span>

          <h1>Open a new account.</h1>

          <p>
            Add another currency account and manage your money from one
            convenient place.
          </p>
        </section>

        <div className="city-create-layout">
          <section className="city-create-form-card">
            <div className="city-create-card-heading">
              <div>
                <span className="city-create-step">ACCOUNT SETUP</span>
                <h2>Account details</h2>
                <p>Choose the currency for your new account.</p>
              </div>

              <div className="city-create-heading-icon">
                <Icon name="LuLandmark" />
              </div>
            </div>

            <form onSubmit={handleCreateAccount}>
              <div className="city-field-group">
                <label htmlFor="accountCurrency">
                  Select account currency
                </label>

                <div className="city-select-wrapper">
                  <Icon name="LuGlobe" />

                  <select
                    id="accountCurrency"
                    value={currencyName}
                    onChange={(e) => handleCurrencyChange(e.target.value)}
                    required
                  >
                    <option value="">Choose a currency</option>

                    {currencies.map((currency, index) => (
                      <option
                        key={`${currency.value}-${index}`}
                        value={currency.value}
                      >
                        {currency.display}
                      </option>
                    ))}
                  </select>

                  <Icon name="LuChevronDown" />
                </div>

                <small>
                  Select the currency you want this account to hold.
                </small>
              </div>

              {selectedCurrency && (
                <div className="city-currency-preview">
                  <div className="city-currency-symbol">
                    {sign}
                  </div>

                  <div className="city-currency-info">
                    <span>SELECTED ACCOUNT</span>
                    <strong>{currencyName}</strong>
                    <small>{country}</small>
                  </div>

                  <Icon name="LuCheckCircle" />
                </div>
              )}

              <div className="city-create-divider" />

              <div className="city-field-group">
                <label htmlFor="accountPassword">
                  Confirm your login password
                </label>

                <div className="city-password-wrapper">
                  <Icon name="LuLock" />

                  <input
                    id="accountPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your login password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <Icon name={showPassword ? "LuEyeOff" : "LuEye"} />
                  </button>
                </div>

                <small>
                  Your password is required to authorize this account creation.
                </small>
              </div>

              <div className="city-create-security-note">
                <Icon name="LuShieldCheck" />

                <div>
                  <strong>Your account is protected</strong>
                  <p>
                    Your password is used to verify this request securely.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="city-primary-button"
                disabled={!isValid}
              >
                Create account
                <Icon name="LuArrowRight" />
              </button>

              <p className="city-create-footnote">
                By continuing, you authorize City Bank to create this
                currency account under your existing profile.
              </p>
            </form>
          </section>

          <aside className="city-create-side">
            <div className="city-create-side-icon">
              <Icon name="LuGlobe2" />
            </div>

            <span>ONE BANK. MULTIPLE CURRENCIES.</span>

            <h3>Your money, across currencies.</h3>

            <p>
              Create additional currency accounts and keep your finances
              organized in one place.
            </p>

            <div className="city-create-side-line" />

            <div className="city-create-benefit">
              <Icon name="LuCheck" />
              <span>Manage multiple currency accounts</span>
            </div>

            <div className="city-create-benefit">
              <Icon name="LuCheck" />
              <span>Keep your accounts in one dashboard</span>
            </div>

            <div className="city-create-benefit">
              <Icon name="LuCheck" />
              <span>Convenient account management</span>
            </div>

            <div className="city-create-side-footer">
              <span>SECURE BANKING</span>
              <Icon name="LuShieldCheck" />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
