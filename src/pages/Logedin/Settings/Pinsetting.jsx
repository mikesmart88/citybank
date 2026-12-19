import { useState } from "react";
import { Changepin } from "../../../services/AuthServices";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import BackButton from "../../../Components/Buttons/BackButton";

export default function PinReset() {
  const [oldpin, setOldpin] = useState("");
  const [pin, setPin] = useState("");
  const [confpin, setConfPin] = useState("");
  const [showOldPin, setShowOldPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const { showLoader, hideLoader } = useLoader();
  const { showAlert } = useAlert();

  const isValid =
    /^\d{4}$/.test(oldpin) &&
    /^\d{4}$/.test(pin) &&
    /^\d{4}$/.test(confpin) &&
    pin === confpin &&
    oldpin !== pin;

  const handlePinChange = async (e) => {
    e.preventDefault();

    if (!isValid) {
      showAlert({
        type: "failed",
        message: "Please enter valid PINs and make sure the new PINs match."
      });
      return;
    }

    showLoader();

    try {
      const formData = new FormData();

      // Keep the existing API field names
      formData.append("old_pin", oldpin);
      formData.append("new_pin", pin);
      formData.append("confirm_pin", confpin);

      const data = await Changepin(formData);

      if (data?.data?.success || data?.success) {
        showAlert({
          type: "success",
          message:
            data?.data?.message ||
            data?.success ||
            "Your transaction PIN has been changed successfully."
        });

        setOldpin("");
        setPin("");
        setConfPin("");
      } else {
        showAlert({
          type: "failed",
          message:
            data?.data?.message ||
            data?.message ||
            "Unable to change your transaction PIN."
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "An error occurred while changing your transaction PIN."
      });
    } finally {
      hideLoader();
    }
  };

  return (
    <main className="city-dashboard-main city-pin-reset">
      <div className="city-pin-header">
        <BackButton />

        <div>
          <span className="city-section-label">SECURITY SETTINGS</span>
          <h2>Change Transaction PIN</h2>
          <p>
            Update your transaction PIN to keep your City Bank account secure.
          </p>
        </div>
      </div>

      <div className="city-pin-layout">
        <div className="city-pin-info">
          <div className="city-pin-icon">
            <i className="ri-shield-keyhole-line"></i>
          </div>

          <h3>Protect your transactions</h3>

          <p>
            Your transaction PIN helps protect transfers, payments, and other
            sensitive account activities.
          </p>

          <div className="city-pin-security-note">
            <i className="ri-lock-line"></i>
            <div>
              <strong>Keep your PIN private</strong>
              <span>
                Never share your transaction PIN with anyone, including
                someone claiming to be from City Bank.
              </span>
            </div>
          </div>
        </div>

        <div className="city-pin-form-card">
          <div className="city-pin-form-heading">
            <h3>Update your PIN</h3>
            <p>Enter your current PIN and choose a new four-digit PIN.</p>
          </div>

          <form onSubmit={handlePinChange}>
            <div className="city-pin-field">
              <label htmlFor="old-pin">Current transaction PIN</label>

              <div className="city-pin-input-wrap">
                <input
                  id="old-pin"
                  type={showOldPin ? "text" : "password"}
                  inputMode="numeric"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  autoComplete="current-password"
                  placeholder="Enter current PIN"
                  value={oldpin}
                  onChange={(e) =>
                    setOldpin(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowOldPin(!showOldPin)}
                  aria-label={showOldPin ? "Hide PIN" : "Show PIN"}
                >
                  <i className={showOldPin ? "ri-eye-off-line" : "ri-eye-line"}></i>
                </button>
              </div>
            </div>

            <div className="city-pin-field">
              <label htmlFor="new-pin">New transaction PIN</label>

              <div className="city-pin-input-wrap">
                <input
                  id="new-pin"
                  type={showNewPin ? "text" : "password"}
                  inputMode="numeric"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  autoComplete="new-password"
                  placeholder="Create a new PIN"
                  value={pin}
                  onChange={(e) =>
                    setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowNewPin(!showNewPin)}
                  aria-label={showNewPin ? "Hide PIN" : "Show PIN"}
                >
                  <i className={showNewPin ? "ri-eye-off-line" : "ri-eye-line"}></i>
                </button>
              </div>
            </div>

            <div className="city-pin-field">
              <label htmlFor="confirm-pin">Confirm new transaction PIN</label>

              <div className="city-pin-input-wrap">
                <input
                  id="confirm-pin"
                  type={showConfirmPin ? "text" : "password"}
                  inputMode="numeric"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  autoComplete="new-password"
                  placeholder="Re-enter your new PIN"
                  value={confpin}
                  onChange={(e) =>
                    setConfPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPin(!showConfirmPin)}
                  aria-label={showConfirmPin ? "Hide PIN" : "Show PIN"}
                >
                  <i className={showConfirmPin ? "ri-eye-off-line" : "ri-eye-line"}></i>
                </button>
              </div>

              {confpin.length === 4 && (
                <span className={pin === confpin ? "city-pin-match" : "city-pin-mismatch"}>
                  <i className={pin === confpin ? "ri-check-line" : "ri-error-warning-line"}></i>
                  {pin === confpin ? "PINs match" : "PINs do not match"}
                </span>
              )}
            </div>

            <div className="city-pin-requirements">
              <i className="ri-information-line"></i>
              Your PIN must contain exactly four digits and must be different
              from your current PIN.
            </div>

            <button
              type="submit"
              className="city-primary-button"
              disabled={!isValid}
            >
              Update Transaction PIN
              <i className="ri-arrow-right-line"></i>
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}