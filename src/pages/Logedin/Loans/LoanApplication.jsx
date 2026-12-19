
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useData } from "../../../hooks/UseData";
import { useAlert } from "../../../contexts/AlertContext";
import currencies from "../../../assets/currencies.json";
import BackButton from "../../../Components/Buttons/BackButton";

export default function LoanForm() {
  const navigate = useNavigate();
  const { useraccount } = useData();
  const { showAlert } = useAlert();

  const [step, setStep] = useState(1);
  const [currency, setCurrency] = useState("");
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [facility, setFacility] = useState("");
  const [netIncome, setNetIncome] = useState("");
  const [bankStatement, setBankStatement] = useState(null);
  const [isPrimaryBank, setIsPrimaryBank] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState("idle");

  const currencyOptions = currencies.map((item) => ({
    label: item.display,
    value: item.value,
    sign: item.sign,
  }));

  const durationOptions = [
    { label: "1 Month", value: "1" },
    { label: "3 Months", value: "3" },
    { label: "6 Months", value: "6" },
    { label: "12 Months", value: "12" },
  ];

  const facilityOptions = [
    { label: "Overdraft", value: "overdraft" },
    { label: "Term Loan", value: "term_loan" },
    { label: "Revolving Credit", value: "revolving_credit" },
    { label: "Invoice Financing", value: "invoice_financing" },
    { label: "Trade Finance", value: "trade_finance" },
    { label: "Letter of Credit", value: "letter_of_credit" },
    { label: "Equipment Financing", value: "equipment_financing" },
    { label: "Merchant Cash Advance", value: "merchant_cash_advance" },
    { label: "Business Line of Credit", value: "business_line_of_credit" },
    { label: "SBA Loan", value: "sba_loan" },
    { label: "Microloan", value: "microloan" },
    { label: "Peer-to-Peer Lending", value: "peer_to_peer_lending" },
    { label: "Crowdfunding", value: "crowdfunding" },
  ];

  const activeAccounts =
    useraccount?.accounts?.filter(
      (account) => account.is_active === true
    ) || [];

  const selectedCurrency = currencyOptions.find(
    (item) => item.value === currency
  );

  const matchingAccount = activeAccounts.find(
    (account) =>
      account.currencycode === currency ||
      account.currencyName === currency
  );

  const selectedFacility = facilityOptions.find(
    (item) => item.value === facility
  );

  const stepOneValid =
    currency.trim() !== "" &&
    Number(amount) >= 5 &&
    duration !== "" &&
    facility !== "" &&
    Boolean(matchingAccount);

  const stepTwoValid =
    Number(netIncome) > 0 &&
    Boolean(bankStatement) &&
    acceptedTerms;

  const handleNext = (e) => {
    e.preventDefault();

    if (!stepOneValid) {
      showAlert({
        type: "failed",
        message:
          "Please complete all loan details and ensure you have an active account in the selected currency.",
      });
      return;
    }

    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!stepTwoValid || applicationStatus === "processing") return;

    // Simulated application processing. No API request is made here.
    setShowProcessingModal(true);
    setApplicationStatus("processing");

    window.setTimeout(() => {
      setApplicationStatus("success");
    }, 1800);
  };

  const closeModal = () => {
    if (applicationStatus === "processing") return;

    setShowProcessingModal(false);
    setApplicationStatus("idle");
  };

  const goToLoans = () => {
    setShowProcessingModal(false);
    navigate("/loans/");
  };

  const goToDashboard = () => {
    setShowProcessingModal(false);
    navigate("/dashboard/");
  };

  return (
    <main className="city-dashboard-main city-loan-application">
      <div className="city-loan-form-header">
        <BackButton />

        <div>
          <span className="city-loan-form-eyebrow">
            CITY BANK FINANCIAL SERVICES
          </span>
          <h2>Loan Application</h2>
          <p>
            Tell us what you need and take the next step towards your
            financial goals.
          </p>
        </div>
      </div>

      <div className="city-loan-form-container">
        <div className="city-loan-form-progress">
          <div className="city-loan-progress-top">
            <span>Application progress</span>
            <strong>Step {step} of 2</strong>
          </div>

          <div className="city-loan-progress-track">
            <div
              className="city-loan-progress-fill"
              style={{ width: `${step * 50}%` }}
            />
          </div>

          <div className="city-loan-progress-labels">
            <span className={step >= 1 ? "active" : ""}>
              <i className="ri-file-list-3-line" />
              Loan details
            </span>

            <span className={step >= 2 ? "active" : ""}>
              <i className="ri-bank-line" />
              Financial information
            </span>
          </div>
        </div>

        {step === 1 ? (
          <form className="city-loan-form" onSubmit={handleNext}>
            <div className="city-loan-form-title">
              <div className="city-loan-form-icon">
                <i className="ri-hand-coin-line" />
              </div>

              <div>
                <h3>Complete your loan details</h3>
                <p>
                  Select your preferred loan currency, amount and facility.
                </p>
              </div>
            </div>

            <div className="city-loan-fields">
              <div className="city-loan-field">
                <label>Loan currency</label>

                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  required
                >
                  <option value="">Select loan currency</option>

                  {currencyOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label} ({item.sign})
                    </option>
                  ))}
                </select>

                {currency && (
                  <small>
                    {matchingAccount
                      ? `Active ${matchingAccount.currencyName} account found.`
                      : "You need an active account in this currency to continue."}
                  </small>
                )}
              </div>

              <div className="city-loan-field">
                <label>Loan amount</label>

                <div className="city-loan-amount-input">
                  <span>{selectedCurrency?.sign || "$"}</span>

                  <input
                    type="number"
                    min="5"
                    step="0.01"
                    placeholder="Enter requested amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="city-loan-field">
                <label>Repayment duration</label>

                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                >
                  <option value="">Select duration</option>

                  {durationOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="city-loan-field">
                <label>Loan / credit facility</label>

                <select
                  value={facility}
                  onChange={(e) => setFacility(e.target.value)}
                  required
                >
                  <option value="">Select loan facility</option>

                  {facilityOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="city-loan-information">
              <i className="ri-information-line" />

              <div>
                <strong>Important information</strong>
                <p>
                  You must have an active City Bank account in the same
                  currency as your loan request. If you do not have one,
                  create an account before continuing.
                </p>
                <Link to="/accounts/">View your accounts</Link>
              </div>
            </div>

            <button
              type="submit"
              className="city-loan-submit"
              disabled={!stepOneValid}
            >
              Continue
              <i className="ri-arrow-right-line" />
            </button>
          </form>
        ) : (
          <form className="city-loan-form" onSubmit={handleSubmit}>
            <div className="city-loan-form-title">
              <div className="city-loan-form-icon">
                <i className="ri-wallet-3-line" />
              </div>

              <div>
                <h3>Financial information</h3>
                <p>
                  Provide your income details and supporting bank statement.
                </p>
              </div>
            </div>

            <div className="city-loan-review">
              <div>
                <span>Requested amount</span>
                <strong>
                  {selectedCurrency?.sign || "$"}
                  {Number(amount).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </div>

              <div>
                <span>Duration</span>
                <strong>
                  {duration} {Number(duration) === 1 ? "Month" : "Months"}
                </strong>
              </div>

              <div>
                <span>Facility</span>
                <strong>{selectedFacility?.label}</strong>
              </div>
            </div>

            <div className="city-loan-fields single-column">
              <div className="city-loan-field">
                <label>Monthly net income</label>

                <div className="city-loan-amount-input">
                  <span>{selectedCurrency?.sign || "$"}</span>

                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="Enter your monthly net income"
                    value={netIncome}
                    onChange={(e) => setNetIncome(e.target.value)}
                    required
                  />
                </div>

                <small>Enter your monthly income after deductions.</small>
              </div>

              <div className="city-loan-field">
                <label>Bank statement</label>

                <label className="city-loan-file-upload">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) =>
                      setBankStatement(e.target.files?.[0] || null)
                    }
                    required
                  />

                  <i className="ri-upload-cloud-2-line" />

                  <strong>
                    {bankStatement
                      ? bankStatement.name
                      : "Upload your bank statement"}
                  </strong>

                  <span>
                    PDF, JPG or PNG. Select a supporting financial document.
                  </span>
                </label>
              </div>
            </div>

            <label className="city-loan-checkbox">
              <input
                type="checkbox"
                checked={isPrimaryBank}
                onChange={(e) => setIsPrimaryBank(e.target.checked)}
              />
              <span>City Bank is my primary bank account.</span>
            </label>

            <label className="city-loan-checkbox">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <span>
                I confirm that the information supplied is accurate and
                authorize City Bank to review my application.
              </span>
            </label>

            <div className="city-loan-information">
              <i className="ri-shield-check-line" />

              <div>
                <strong>Your information is protected</strong>
                <p>
                  Your financial information and supporting documents should
                  only be submitted through the official City Bank application.
                </p>
              </div>
            </div>

            <div className="city-loan-form-actions">
              <button
                type="button"
                className="city-loan-back-btn"
                onClick={handleBack}
              >
                <i className="ri-arrow-left-line" />
                Back
              </button>

              <button
                type="submit"
                className="city-loan-submit"
                disabled={!stepTwoValid || applicationStatus === "processing"}
              >
                Submit application
                <i className="ri-arrow-right-line" />
              </button>
            </div>
          </form>
        )}
      </div>

      {showProcessingModal && (
        <div
          className="city-loan-modal-overlay"
          role="presentation"
        >
          <div
            className="city-loan-result-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="city-loan-modal-title"
          >
            {applicationStatus === "processing" ? (
              <div className="city-loan-processing">
                <div className="city-loan-processing-icon">
                  <span />
                  <i className="ri-bank-line" />
                </div>

                <span className="city-loan-modal-eyebrow">
                  CITY BANK FINANCIAL SERVICES
                </span>

                <h3 id="city-loan-modal-title">
                  Preparing your application
                </h3>

                <p>
                  Please wait while we prepare your loan application summary.
                </p>

                <div className="city-loan-modal-progress">
                  <span />
                </div>

                <small>Please do not close this window.</small>
              </div>
            ) : (
              <div className="city-loan-success">
                <div className="city-loan-success-icon">
                  <i className="ri-check-line" />
                </div>

                <span className="city-loan-modal-eyebrow">
                  APPLICATION PREPARED
                </span>

                <h3 id="city-loan-modal-title">
                  Your application is ready
                </h3>

                <p>
                  Your loan details have been completed successfully. This is
                  a demonstration of the application flow; your application
                  has not been sent to City Bank for review.
                </p>

                <div className="city-loan-modal-summary">
                  <div>
                    <span>Requested amount</span>
                    <strong>
                      {selectedCurrency?.sign || "$"}
                      {Number(amount).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </strong>
                  </div>

                  <div>
                    <span>Repayment period</span>
                    <strong>
                      {duration} {Number(duration) === 1 ? "Month" : "Months"}
                    </strong>
                  </div>

                  <div>
                    <span>Loan facility</span>
                    <strong>{selectedFacility?.label}</strong>
                  </div>
                </div>

                <div className="city-loan-demo-notice">
                  <i className="ri-information-line" />
                  <span>
                    No application has been saved or submitted to the bank.
                  </span>
                </div>

                <div className="city-loan-modal-actions">
                  <button
                    type="button"
                    className="city-loan-modal-primary"
                    onClick={goToLoans}
                  >
                    View loan applications
                    <i className="ri-arrow-right-line" />
                  </button>

                  <button
                    type="button"
                    className="city-loan-modal-secondary"
                    onClick={goToDashboard}
                  >
                    Back to dashboard
                  </button>

                  <button
                    type="button"
                    className="city-loan-modal-close"
                    onClick={closeModal}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
