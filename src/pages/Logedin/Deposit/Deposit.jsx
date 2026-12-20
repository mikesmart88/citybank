import { useState } from "react";
import { useNavigate } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import { useData } from "../../../hooks/UseData";
import { useAlert } from "../../../contexts/AlertContext";
import Icon from "../../../Components/Icons/Icon";

export default function Deposit() {
  const navigate = useNavigate();
  const { useraccount, supportData } = useData();
  const { showAlert } = useAlert();

  const [step, setStep] = useState(1);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [selectedPaymentIndex, setSelectedPaymentIndex] = useState(0);
  const [amount, setAmount] = useState("");

  const accounts = useraccount?.accounts || [];
  const paymentWays = supportData?.paymentWays || [];

  const payment = paymentWays[selectedPaymentIndex] || null;
  const validAmount = Number(amount) >= 10;

  const handleSwitchWallet = () => {
    if (paymentWays.length <= 1) return;

    setSelectedPaymentIndex((current) => (current + 1) % paymentWays.length);
  };

  const handleContinue = (e) => {
    e.preventDefault();

    if (!selectedAccount) {
      showAlert({
        type: "warning",
        message: "Please select an account to deposit into.",
      });
      return;
    }

    if (!validAmount) {
      showAlert({
        type: "warning",
        message: "The minimum deposit amount is 10.",
      });
      return;
    }

    if (!payment?.walletAddress) {
      showAlert({
        type: "error",
        message: "Cryptocurrency deposit details are currently unavailable.",
      });
      return;
    }

    setStep(2);
  };

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(String(value));

      showAlert({
        type: "success",
        message: `${label} copied successfully.`,
      });
    } catch {
      showAlert({
        type: "error",
        message: `Unable to copy ${label.toLowerCase()}.`,
      });
    }
  };

  const handleConfirm = () => {
    showAlert({
      type: "info",
      message:
        "Your wallet details are ready. Deposit confirmation is not yet connected to the payment backend.",
    });
  };

  return (
    <main className="dashboard-main-content city-deposit-page">
      <div className="deposit-heading">
        <button
          type="button"
          className="deposit-back"
          onClick={() => navigate(-1)}
        >
          <Icon name="LuArrowLeft" />
          Back
        </button>

        <span className="deposit-eyebrow">CITY BANK / ADD FUNDS</span>
        <h1>Crypto deposit</h1>
        <p>
          Fund your City Bank account using cryptocurrency. Follow the steps
          below to complete your deposit.
        </p>
      </div>

      <div className="deposit-layout">
        <section className="deposit-main-card">
          <div className="deposit-step-header">
            <div>
              <span>DEPOSIT PROCESS</span>
              <h2>{step === 1 ? "Set up your deposit" : "Send your crypto"}</h2>
              <p>
                {step === 1
                  ? "Choose where you want your funds deposited."
                  : "Use the wallet details below to make your deposit."}
              </p>
            </div>

            <div className="deposit-step-count">
              <strong>0{step}</strong>
              <span>/ 02</span>
            </div>
          </div>

          <div className="deposit-progress">
            <div className={step === 1 ? "active" : "completed"} />
            <div className={step === 2 ? "active" : ""} />
          </div>

          {step === 1 ? (
            <form className="deposit-form" onSubmit={handleContinue}>
              <div className="deposit-field">
                <label>Select destination account</label>

                <div className="deposit-account-options">
                  {accounts.map((account, index) => {
                    const selected = selectedAccount === account;

                    return (
                      <button
                        type="button"
                        key={`${account.currencycode}-${index}`}
                        className={`deposit-account-option ${
                          selected ? "selected" : ""
                        }`}
                        onClick={() => setSelectedAccount(account)}
                      >
                        <span className="deposit-account-symbol">
                          {account.currencycode}
                        </span>

                        <span className="deposit-account-info">
                          <strong>{account.currencyName}</strong>
                          <small>{account.country}</small>
                        </span>

                        <span className="deposit-account-check">
                          {selected && <Icon name="LuCheck" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {!accounts.length && (
                  <p className="deposit-empty-account">
                    No accounts are available. Please create an account before
                    making a deposit.
                  </p>
                )}
              </div>

              <div className="deposit-field">
                <label htmlFor="deposit-amount">Deposit amount</label>

                <div className="deposit-amount-input">
                  <input
                    id="deposit-amount"
                    type="number"
                    min="10"
                    step="any"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                  <span>{selectedAccount?.currencycode || "—"}</span>
                </div>

                <small>Minimum deposit: 10</small>
              </div>

              <div className="deposit-information">
                <Icon name="LuInfo" />
                <div>
                  <strong>Before you continue</strong>
                  <p>
                    Ensure you select the correct destination account. Your
                    deposit will be credited to the account selected above after
                    payment verification.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="deposit-primary-button"
                disabled={!selectedAccount || !validAmount}
              >
                Continue to payment
                <Icon name="LuArrowRight" />
              </button>
            </form>
          ) : (
            <div className="deposit-payment">
              <div className="deposit-payment-summary">
                <div>
                  <small>DESTINATION ACCOUNT</small>
                  <strong>{selectedAccount?.currencyName} account</strong>
                </div>

                <div>
                  <small>DEPOSIT AMOUNT</small>
                  <strong>
                    {amount} {selectedAccount?.currencycode}
                  </strong>
                </div>
              </div>

              {!payment?.walletAddress ? (
                <div className="deposit-wallet-unavailable">
                  <Icon name="LuAlertCircle" />
                  <strong>Wallet unavailable</strong>
                  <p>
                    We couldn't retrieve the cryptocurrency wallet details.
                    Please try again later.
                  </p>
                </div>
              ) : (
                <>
                  <div className="deposit-qr-section">
                    {paymentWays.length > 1 && (
                      <button
                        type="button"
                        className="deposit-secondary-button"
                        onClick={handleSwitchWallet}
                      >
                        Switch Wallet
                      </button>
                    )}

                    <div className="deposit-qr-frame">
                      <QRCodeSVG
                        value={payment.walletAddress}
                        size={190}
                        level="H"
                        includeMargin
                      />
                    </div>

                    <strong>Scan to deposit</strong>

                    <p>
                      Scan this QR code using your crypto wallet to access the
                      deposit address.
                    </p>

                    {paymentWays.length > 1 && (
                      <small>
                        Wallet {selectedPaymentIndex + 1} of{" "}
                        {paymentWays.length}
                      </small>
                    )}
                  </div>

                  <div className="deposit-wallet-details">
                    <div className="deposit-wallet-row">
                      <div>
                        <small>CRYPTOCURRENCY</small>
                        <strong>{payment.coinName}</strong>
                      </div>

                      <button
                        type="button"
                        onClick={() => copyValue(payment.coinName, "Coin name")}
                      >
                        <Icon name="LuCopy" />
                      </button>
                    </div>

                    <div className="deposit-wallet-row">
                      <div>
                        <small>NETWORK</small>
                        <strong>{payment.tokenNetwork}</strong>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          copyValue(payment.tokenNetwork, "Network")
                        }
                      >
                        <Icon name="LuCopy" />
                      </button>
                    </div>

                    <div className="deposit-wallet-row address">
                      <div>
                        <small>DEPOSIT WALLET ADDRESS</small>
                        <strong>{payment.walletAddress}</strong>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          copyValue(payment.walletAddress, "Wallet address")
                        }
                      >
                        <Icon name="LuCopy" />
                      </button>
                    </div>
                  </div>

                  <div className="deposit-warning">
                    <Icon name="LuAlertTriangle" />
                    <p>
                      Only send {payment.coinName} through the{" "}
                      {payment.tokenNetwork} network. Sending funds through
                      another network may result in permanent loss of your
                      cryptocurrency.
                    </p>
                  </div>
                </>
              )}

              <div className="deposit-payment-actions">
                <button
                  type="button"
                  className="deposit-secondary-button"
                  onClick={() => setStep(1)}
                >
                  <Icon name="LuArrowLeft" />
                  Back
                </button>

                <button
                  type="button"
                  className="deposit-primary-button"
                  disabled={!payment?.walletAddress}
                  onClick={handleConfirm}
                >
                  Confirm payment
                  <Icon name="LuArrowRight" />
                </button>
              </div>
            </div>
          )}
        </section>

        <aside className="deposit-side-panel">
          <div className="deposit-side-icon">
            <Icon name="LuShieldCheck" />
          </div>

          <span>SECURE CRYPTO DEPOSITS</span>
          <h3>Deposit with confidence.</h3>
          <p>
            Always verify the cryptocurrency and network before sending funds to
            your deposit address.
          </p>

          <div className="deposit-side-divider" />

          <div className="deposit-side-point">
            <Icon name="LuQrCode" />
            <div>
              <strong>QR code payments</strong>
              <small>Scan your wallet address easily.</small>
            </div>
          </div>

          <div className="deposit-side-point">
            <Icon name="LuWallet" />
            <div>
              <strong>Direct wallet transfer</strong>
              <small>Copy the address and send from your wallet.</small>
            </div>
          </div>

          <div className="deposit-side-point">
            <Icon name="LuLockKeyhole" />
            <div>
              <strong>Network awareness</strong>
              <small>Always check the supported network.</small>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
