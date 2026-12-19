
import { useState } from "react";
import { useNavigate } from "react-router";
import ReactCountryFlag from "react-country-flag";

import { useData } from "../../../hooks/UseData";
import { getCountryCode } from "../../../helpers/getCountryCode";
import { SendFunds as SendFundsService } from "../../../services/TransactionServices";
import { useLoader } from "../../../contexts/LoaderContext";

const SERVICE_FEE = 0.2;

const formatMoney = (value, currency = "") => {
  const amount = Number(value || 0);

  return `${currency ? `${currency} ` : ""}${amount.toLocaleString(
    undefined,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
};

const normalizeStatus = (status) => {
  const value = String(status || "").toLowerCase();

  if (
    ["success", "successful", "completed", "complete", "approved"].includes(
      value
    )
  ) {
    return "success";
  }

  if (
    ["pending", "processing", "in_progress", "initiated"].includes(value)
  ) {
    return "pending";
  }

  return "failed";
};

// Correctly detect insufficient funds from Django/API error responses.
const getTransactionErrorStatus = (error) => {
  const response = error?.response?.data;

  const extractMessages = (value) => {
    if (typeof value === "string") return value;

    if (Array.isArray(value)) {
      return value.map(extractMessages).join(" ");
    }

    if (value && typeof value === "object") {
      return Object.entries(value)
        .map(([key, item]) => `${key} ${extractMessages(item)}`)
        .join(" ");
    }

    return "";
  };

  const message = extractMessages(response).toLowerCase();

  const insufficientKeywords = [
    "insufficient",
    "not enough balance",
    "low balance",
    "insufficient_balance",
    "insufficient funds",
    "available balance is too low",
    "account balance is too low",
    "not enough funds",
    "insufficient account balance",
  ];

  if (
    insufficientKeywords.some((keyword) => message.includes(keyword))
  ) {
    return "insufficient";
  }

  return "failed";
};

function TransactionPinModal({ isOpen, onClose, onSubmit, loading }) {
  const [pin, setPin] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (pin.length < 4) return;

    onSubmit(pin);
    setPin("");
  };

  return (
    <div className="city-modal-overlay">
      <div
        className="city-pin-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pin-modal-title"
      >
        <button
          type="button"
          className="city-modal-close"
          onClick={onClose}
          aria-label="Close PIN modal"
        >
          ×
        </button>

        <div className="city-pin-icon">●</div>

        <h2 id="pin-modal-title">Authorize transfer</h2>

        <p>
          Enter your transaction PIN to securely authorize this transfer.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="transaction-pin">Transaction PIN</label>

          <input
            id="transaction-pin"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={6}
            placeholder="Enter your PIN"
            value={pin}
            onChange={(e) =>
              setPin(e.target.value.replace(/\D/g, ""))
            }
            required
          />

          <button
            type="submit"
            className="city-primary-button"
            disabled={pin.length < 4 || loading}
          >
            {loading ? "Processing..." : "Confirm transfer"}
          </button>

          <button
            type="button"
            className="city-text-button"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

function TransactionResultModal({
  isOpen,
  transaction,
  onClose,
  onHistory,
}) {
  const [showReceipt, setShowReceipt] = useState(false);

  if (!isOpen || !transaction) return null;

  const status = transaction.status;

  const isSuccess = status === "success";
  const isPending = status === "pending";
  const isInsufficient = status === "insufficient";

  const title = isSuccess
    ? "Transfer successful"
    : isPending
    ? "Transfer processing"
    : isInsufficient
    ? "Insufficient funds"
    : "Transfer unsuccessful";

  const description = isSuccess
    ? "Your transfer has been submitted successfully."
    : isPending
    ? "Your transfer is being processed. You can check its status in your transaction history."
    : isInsufficient
    ? "Your available account balance is not enough to complete this transfer. Please add funds and try again."
    : transaction.message ||
      "We couldn't complete your transfer. Please review the details below.";

  const statusLabel = isSuccess
    ? "Successful"
    : isPending
    ? "Pending"
    : isInsufficient
    ? "Insufficient funds"
    : "Failed";

  const currency = transaction.amount || "";

  const copyReference = async () => {
    if (!transaction.reference) return;

    try {
      await navigator.clipboard.writeText(transaction.reference);
    } catch {
      // Clipboard access may be unavailable in some browsers.
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="city-result-overlay">
      <div
        className="city-result-page"
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-result-title"
      >
        <div className="city-result-topbar">
          <div className="city-result-brand">
            <span className="city-brand-mark">C</span>
            <span>City Bank</span>
          </div>

          <button
            type="button"
            className="city-result-close"
            onClick={onClose}
            aria-label="Close transaction result"
          >
            ×
          </button>
        </div>

        <div className="city-result-content">
          <div className={`city-result-symbol ${status}`}>
            {isSuccess
              ? "✓"
              : isPending
              ? "…"
              : isInsufficient
              ? "!"
              : "×"}
          </div>

          <span className={`city-status-label ${status}`}>
            {statusLabel}
          </span>

          <h1 id="transaction-result-title">{title}</h1>

          <p className="city-result-description">{description}</p>

          <div className="city-result-amount">
            <span>Transfer amount</span>
            <strong>
              {transaction.amount}
            </strong>
          </div>

          <div className="city-receipt-card">
            <div className="city-receipt-heading">
              <div>
                <span>TRANSACTION DETAILS</span>
                <h3>Transfer summary</h3>
              </div>

              <span className={`city-receipt-status ${status}`}>
                {statusLabel}
              </span>
            </div>

            <div className="city-receipt-row">
              <span>Recipient</span>
              <strong>{transaction.recipient || "Not available"}</strong>
            </div>

            <div className="city-receipt-row">
              <span>Bank</span>
              <strong>{transaction.bankName || "Not available"}</strong>
            </div>

            <div className="city-receipt-row">
              <span>Account number</span>
              <strong>
                {transaction.accountNumber || "Not available"}
              </strong>
            </div>

            <div className="city-receipt-row">
              <span>Source account</span>
              <strong>
                {transaction.sourceAccount || "Not available"}
              </strong>
            </div>

            <div className="city-receipt-row">
              <span>Service fee</span>
              <strong>
                {formatMoney(transaction.fee, currency)}
              </strong>
            </div>

            <div className="city-receipt-row">
              <span>Date</span>
              <strong>{transaction.date || "Not available"}</strong>
            </div>

            <div className="city-receipt-row">
              <span>Reference</span>
              <strong className="city-reference">
                {transaction.reference || "Not available"}

                {transaction.reference && (
                  <button
                    type="button"
                    onClick={copyReference}
                    title="Copy reference"
                  >
                    Copy
                  </button>
                )}
              </strong>
            </div>

            <div className="city-receipt-total">
              <span>Total debited</span>
              <strong>
                {formatMoney(transaction.totalDebit, currency)}
              </strong>
            </div>
          </div>

          {showReceipt && (
            <div className="city-receipt-expanded">
              <h3>Payment receipt</h3>

              <p>
                Keep this transaction information for your records.
              </p>

              <div className="city-receipt-expanded-details">
                <span>Transaction reference</span>
                <strong>
                  {transaction.reference || "Not available"}
                </strong>

                <span>Transaction status</span>
                <strong>{statusLabel}</strong>

                <span>Beneficiary</span>
                <strong>
                  {transaction.recipient || "Not available"}
                </strong>

                <span>Amount</span>
                <strong>
                  {transaction.amount}
                </strong>

                <span>Total debit</span>
                <strong>
                  {formatMoney(transaction.totalDebit, currency)}
                </strong>
              </div>
            </div>
          )}

          <div className="city-result-actions">
            <button
              type="button"
              className="city-primary-button"
              onClick={() => setShowReceipt(!showReceipt)}
            >
              {showReceipt ? "Hide receipt" : "View receipt"}
            </button>

            <button
              type="button"
              className="city-secondary-button"
              onClick={handlePrint}
            >
              Print receipt
            </button>

            <button
              type="button"
              className="city-secondary-button"
              onClick={onHistory}
            >
              Transaction history
            </button>

            <button
              type="button"
              className="city-text-button"
              onClick={onClose}
            >
              Back to dashboard
            </button>
          </div>

          <div className="city-result-security">
            <span>●</span>
            Your transaction information is securely displayed.
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SendFunds() {
  const navigate = useNavigate();

  const { useraccount } = useData();
  const { showLoader, hideLoader } = useLoader();

  const [step, setStep] = useState(1);

  const [selectedAccount, setSelectedAccount] = useState(null);

  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [amount, setAmount] = useState("");

  const [openPin, setOpenPin] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [showStatus, setShowStatus] = useState(false);
  const [statusData, setStatusData] = useState(null);

  const accounts = (useraccount?.accounts || []).filter(
    (account) => account.is_active === true
  );

  const parsedAmount = Number(amount);
  const totalDebit = parsedAmount + SERVICE_FEE;

  const stepOneValid = Boolean(selectedAccount);

  const stepTwoValid =
    bankName.trim().length > 0 &&
    accountNumber.trim().length >= 6 &&
    firstName.trim().length > 0 &&
    lastName.trim().length > 0;

  const stepThreeValid =
    amount !== "" &&
    Number.isFinite(parsedAmount) &&
    parsedAmount >= 5;

  const handleNext = () => {
    if (step === 1 && stepOneValid) setStep(2);
    if (step === 2 && stepTwoValid) setStep(3);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleOpenPin = (e) => {
    e.preventDefault();

    if (!stepThreeValid) return;

    setOpenPin(true);
  };

  const handleTransaction = async (pin) => {
    if (submitting) return;

    setSubmitting(true);
    showLoader();

    try {
      const formData = new FormData();

      formData.append("account", selectedAccount.currencyName);
      formData.append("country", selectedAccount.country);
      formData.append("bank_name", bankName.trim());
      formData.append("account_number", accountNumber.trim());
      formData.append("first_name", firstName.trim());
      formData.append("last_name", lastName.trim());

      // Preserves your existing API behaviour.
      formData.append("amount", totalDebit.toFixed(2));

      formData.append("code", selectedAccount.currencycode);
      formData.append("pin", pin);

      const data = await SendFundsService(formData);

      setStatusData({
        status: normalizeStatus(data?.status),
        amount: data?.amount ?? parsedAmount,
        fee: SERVICE_FEE,
        totalDebit,
        currency: selectedAccount.currencycode,
        recipient:
          data?.recipient ||
          `${firstName.trim()} ${lastName.trim()}`,
        bankName,
        accountNumber,
        sourceAccount: `${selectedAccount.currencyName} (${selectedAccount.country})`,
        date: data?.date || new Date().toLocaleString(),
        reference:
          data?.reference ||
          data?.transaction_reference ||
          data?.transaction_id ||
          "",
      });

      setOpenPin(false);
      setShowStatus(true);
    } catch (error) {
      const responseData = error?.response?.data;

      // IMPORTANT: Actually call the insufficient-funds detector.
      const transactionStatus = getTransactionErrorStatus(error);

      const errorMessage =
        typeof responseData === "string"
          ? responseData
          : responseData?.message ||
            responseData?.error ||
            responseData?.detail ||
            "We couldn't process your transfer.";

      setStatusData({
        status: transactionStatus,
        amount: parsedAmount,
        fee: SERVICE_FEE,
        totalDebit,
        currency: selectedAccount.currencycode,
        recipient: `${firstName.trim()} ${lastName.trim()}`,
        bankName,
        accountNumber,
        sourceAccount: `${selectedAccount.currencyName} (${selectedAccount.country})`,
        date: new Date().toLocaleString(),
        reference:
          responseData?.reference ||
          responseData?.transaction_reference ||
          "",
        message: errorMessage,
      });

      setOpenPin(false);
      setShowStatus(true);
    } finally {
      setSubmitting(false);
      hideLoader();
    }
  };

  const handleCloseStatus = () => {
    setShowStatus(false);
    navigate("/dashboard/");
  };

  const handleHistory = () => {
    setShowStatus(false);
    navigate("/transactions/");
  };

  return (
    <>
      <TransactionPinModal
        isOpen={openPin}
        onClose={() => setOpenPin(false)}
        onSubmit={handleTransaction}
        loading={submitting}
      />

      <TransactionResultModal
        isOpen={showStatus}
        transaction={statusData}
        onClose={handleCloseStatus}
        onHistory={handleHistory}
      />

      <main className="dashboard-main-content city-send-page">
        <div className="city-send-header">
          <div>
            <span className="city-eyebrow">PAYMENTS</span>
            <h1>Send money</h1>
            <p>Transfer funds securely to a beneficiary.</p>
          </div>

          <button
            type="button"
            className="city-back-button"
            onClick={() =>
              step > 1 ? handleBack() : navigate(-1)
            }
          >
            ← Back
          </button>
        </div>

        <div className="city-send-layout">
          <section className="city-send-main">
            <div className="city-step-progress">
              {[1, 2, 3].map((number) => (
                <div
                  className={`city-step-item ${
                    step >= number ? "active" : ""
                  }`}
                  key={number}
                >
                  <span>{number}</span>
                  <small>
                    {number === 1
                      ? "Account"
                      : number === 2
                      ? "Beneficiary"
                      : "Amount"}
                  </small>
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="city-send-section">
                <div className="city-section-heading">
                  <span>STEP 01</span>
                  <h2>Select source account</h2>
                  <p>
                    Choose the active account you want to send money from.
                  </p>
                </div>

                <div className="city-account-options">
                  {accounts.length > 0 ? (
                    accounts.map((account, index) => {
                      const isSelected = selectedAccount === account;

                      return (
                        <button
                          type="button"
                          className={`city-account-option ${
                            isSelected ? "selected" : ""
                          }`}
                          key={account.id || index}
                          onClick={() => setSelectedAccount(account)}
                        >
                          <div className="city-account-flag">
                            <ReactCountryFlag
                              countryCode={getCountryCode(account.country)}
                              svg
                            />
                          </div>

                          <div className="city-account-info">
                            <strong>{account.currencyName}</strong>
                            <span>{account.country}</span>
                            <small>{account.currencycode}</small>
                          </div>

                          <div className="city-account-balance">
                            <small>Available balance</small>
                            <strong>
                              {formatMoney(
                                account.balance,
                                account.currencycode
                              )}
                            </strong>
                          </div>

                          <span className="city-radio-indicator">
                            {isSelected ? "✓" : ""}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="city-empty-accounts">
                      <h3>No active accounts</h3>
                      <p>
                        You need an active account before you can send funds.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="city-primary-button city-next-button"
                  disabled={!stepOneValid}
                  onClick={handleNext}
                >
                  Continue →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="city-send-section">
                <div className="city-section-heading">
                  <span>STEP 02</span>
                  <h2>Beneficiary details</h2>
                  <p>
                    Enter the bank and account details of the recipient.
                  </p>
                </div>

                <div className="city-form-grid">
                  <div className="city-form-field city-full-field">
                    <label>Bank name</label>
                    <input
                      type="text"
                      placeholder="Enter recipient's bank"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                    />
                  </div>

                  <div className="city-form-field city-full-field">
                    <label>Account number</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Enter account number"
                      value={accountNumber}
                      onChange={(e) =>
                        setAccountNumber(
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                    />
                  </div>

                  <div className="city-form-field">
                    <label>First name</label>
                    <input
                      type="text"
                      placeholder="Recipient's first name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>

                  <div className="city-form-field">
                    <label>Last name</label>
                    <input
                      type="text"
                      placeholder="Recipient's last name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="city-selected-account-note">
                  <span>Sending from</span>
                  <strong>
                    {selectedAccount?.currencyName} ·{" "}
                    {selectedAccount?.country}
                  </strong>
                </div>

                <div className="city-form-actions">
                  <button
                    type="button"
                    className="city-secondary-button"
                    onClick={handleBack}
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    className="city-primary-button"
                    disabled={!stepTwoValid}
                    onClick={handleNext}
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="city-send-section">
                <div className="city-section-heading">
                  <span>STEP 03</span>
                  <h2>Transfer amount</h2>
                  <p>
                    Enter how much you want the recipient to receive.
                  </p>
                </div>

                <div className="city-transfer-recipient">
                  <div className="city-recipient-avatar">
                    {firstName.charAt(0).toUpperCase()}
                    {lastName.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>
                      {firstName} {lastName}
                    </strong>
                    <span>{bankName}</span>
                    <small>Account · {accountNumber}</small>
                  </div>
                </div>

                <div className="city-form-field city-amount-field">
                  <label>Amount to send</label>

                  <div className="city-amount-input">
                    <span>{selectedAccount?.currencycode}</span>

                    <input
                      type="number"
                      min="5"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>

                  <small>Minimum transfer amount: 5</small>
                </div>

                <div className="city-fee-summary">
                  <div>
                    <span>Transfer amount</span>
                    <strong>
                      {formatMoney(
                        parsedAmount,
                        selectedAccount?.currencycode
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>Service fee</span>
                    <strong>
                      {formatMoney(
                        SERVICE_FEE,
                        selectedAccount?.currencycode
                      )}
                    </strong>
                  </div>

                  <div className="city-fee-total">
                    <span>Total amount to debit</span>
                    <strong>
                      {formatMoney(
                        totalDebit,
                        selectedAccount?.currencycode
                      )}
                    </strong>
                  </div>
                </div>

                <div className="city-transfer-security">
                  <span>●</span>
                  Your transfer will be submitted securely after PIN
                  authorization.
                </div>

                <div className="city-form-actions">
                  <button
                    type="button"
                    className="city-secondary-button"
                    onClick={handleBack}
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    className="city-primary-button"
                    disabled={!stepThreeValid}
                    onClick={handleOpenPin}
                  >
                    Continue to authorization →
                  </button>
                </div>
              </div>
            )}
          </section>

          <aside className="city-send-sidebar">
            <div className="city-sidebar-card">
              <div className="city-sidebar-icon">↗</div>
              <h3>Secure transfers</h3>
              <p>
                Every transfer requires your transaction PIN for
                authorization.
              </p>

              <div className="city-sidebar-divider" />

              <div className="city-sidebar-tip">
                <strong>Before you send</strong>
                <p>
                  Confirm the beneficiary's account number and bank details
                  before authorizing your payment.
                </p>
              </div>
            </div>

            <div className="city-sidebar-card city-sidebar-help">
              <span>NEED HELP?</span>
              <h3>We're here for you.</h3>
              <p>
                If you experience a transfer issue, check your transaction
                history for the latest status.
              </p>
              <button
                type="button"
                onClick={() => navigate("/transactions/")}
              >
                View transactions →
              </button>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
