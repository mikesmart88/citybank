
import { useMemo, useState } from "react";
import { useData } from "../../../hooks/UseData";
import { ConvertFunds } from "../../../services/TransactionServices";
import { useNavigate } from "react-router";
import {
  LuArrowDownUp,
  LuArrowLeft,
  LuArrowRight,
  LuCircleAlert,
  LuRefreshCw,
  LuWallet,
} from "react-icons/lu";

import { FaCheckCircle } from "react-icons/fa";

export default function ConvertFundsPage() {
  const { useraccount } = useData();
  const navigate = useNavigate();

  const accounts = useMemo(
    () =>
      (useraccount?.accounts || []).filter(
        (account) => account.is_active === true
      ),
    [useraccount]
  );

  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const selectedFrom = accounts.find(
    (account) => account.currencyName === fromAccount
  );

  const selectedTo = accounts.find(
    (account) => account.currencyName === toAccount
  );

  const availableBalance = Number(selectedFrom?.balance || 0);
  const enteredAmount = Number(amount);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    if (!fromAccount || !toAccount) {
      setError("Please select both accounts.");
      return;
    }

    if (fromAccount === toAccount) {
      setError("Please select two different currencies.");
      return;
    }

    if (!amount || !Number.isFinite(enteredAmount) || enteredAmount <= 0) {
      setError("Enter a valid amount.");
      return;
    }

    if (enteredAmount > availableBalance) {
      setError("Insufficient funds in your selected account.");
      return;
    }

    const formData = new FormData();
    formData.append("from", fromAccount);
    formData.append("to", toAccount);
    formData.append("amount", amount);

    try {
      setLoading(true);

      const response = await ConvertFunds(formData);

      if (response?.status === "success") {
        setResult(response);
        setAmount("");
      } else {
        setError(response?.message || "Currency conversion failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        "Unable to complete your conversion. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const swapAccounts = () => {
    setFromAccount(toAccount);
    setToAccount(fromAccount);
    setError("");
    setResult(null);
  };

  return (
    <main className="city-dashboard-main city-convert-page">
      <div className="city-convert-container">
        <button
          type="button"
          className="city-convert-back"
          onClick={() => navigate(-1)}
        >
          <LuArrowLeft />
          <span>Back</span>
        </button>

        <div className="city-convert-heading">
          <span className="city-convert-eyebrow">CURRENCY SERVICES</span>
          <h1>Convert Funds</h1>
          <p>
            Move funds between your active currency accounts.
            Choose your accounts and enter the amount you want to convert.
          </p>
        </div>

        <div className="city-convert-content">
          <section className="city-convert-card">
            <div className="city-convert-card-heading">
              <div className="city-convert-heading-icon">
                <LuArrowDownUp />
              </div>
              <div>
                <h2>Currency conversion</h2>
                <p>Choose the accounts you want to convert between.</p>
              </div>
            </div>

            {error && (
              <div className="city-convert-message error">
                <LuCircleAlert />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <div className="city-convert-message success">
               <FaCheckCircle />
                <div>
                  <strong>Conversion successful</strong>
                  <span>Your conversion request was completed.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="city-convert-account-grid">
                <div className="city-convert-field">
                  <label htmlFor="fromAccount">From account</label>

                  <div className="city-convert-select-wrap">
                    <LuWallet />
                    <select
                      id="fromAccount"
                      value={fromAccount}
                      onChange={(e) => {
                        setFromAccount(e.target.value);
                        setError("");
                        setResult(null);
                      }}
                      required
                    >
                      <option value="">Select source account</option>
                      {accounts.map((account) => (
                        <option
                          key={account.id || account.currencyName}
                          value={account.currencyName}
                          disabled={account.currencyName === toAccount}
                        >
                          {account.currencyName} - {account.country}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedFrom && (
                    <div className="city-convert-balance">
                      <span>Available balance</span>
                      <strong>
                        {selectedFrom.currencycode || selectedFrom.currencyName}{" "}
                        {Number(selectedFrom.balance || 0).toLocaleString()}
                      </strong>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="city-convert-swap"
                  onClick={swapAccounts}
                  disabled={!fromAccount || !toAccount}
                  title="Swap accounts"
                >
                  <LuArrowDownUp />
                </button>

                <div className="city-convert-field">
                  <label htmlFor="toAccount">To account</label>

                  <div className="city-convert-select-wrap">
                    <LuWallet />
                    <select
                      id="toAccount"
                      value={toAccount}
                      onChange={(e) => {
                        setToAccount(e.target.value);
                        setError("");
                        setResult(null);
                      }}
                      required
                    >
                      <option value="">Select destination account</option>
                      {accounts.map((account) => (
                        <option
                          key={account.id || account.currencyName}
                          value={account.currencyName}
                          disabled={account.currencyName === fromAccount}
                        >
                          {account.currencyName} - {account.country}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedTo && (
                    <div className="city-convert-balance">
                      <span>Destination account</span>
                      <strong>
                        {selectedTo.currencycode || selectedTo.currencyName}
                      </strong>
                    </div>
                  )}
                </div>
              </div>

              <div className="city-convert-divider">
                <span />
                <LuArrowRight />
                <span />
              </div>

              <div className="city-convert-field city-convert-amount">
                <label htmlFor="convertAmount">Amount to convert</label>
                <div className="city-convert-amount-wrap">
                  <span>
                    {selectedFrom?.currencycode || selectedFrom?.currencyName || "—"}
                  </span>
                  <input
                    id="convertAmount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setError("");
                      setResult(null);
                    }}
                    required
                  />
                </div>
                {selectedFrom && (
                  <small>
                    Maximum available:{" "}
                    {Number(selectedFrom.balance || 0).toLocaleString()}
                  </small>
                )}
              </div>

              <div className="city-convert-notice">
                <LuCircleAlert />
                <p>
                  Review your selected accounts and amount before continuing.
                  Any applicable exchange rate or conversion fee will be
                  determined by the backend.
                </p>
              </div>

              <button
                type="submit"
                className="city-convert-submit"
                disabled={loading || accounts.length < 2}
              >
                {loading ? (
                  <>
                    <LuRefreshCw className="city-convert-spinner" />
                    Processing...
                  </>
                ) : (
                  <>
                    Convert Funds
                    <LuArrowRight />
                  </>
                )}
              </button>

              {accounts.length === 0 && (
                <p className="city-convert-empty">
                  You don't have any active accounts available for conversion.
                </p>
              )}

              {accounts.length === 1 && (
                <p className="city-convert-empty">
                  You need at least two active currency accounts to convert funds.
                </p>
              )}
            </form>
          </section>

          <aside className="city-convert-info">
            <div className="city-convert-info-icon">
              <LuWallet />
            </div>
            <h3>Your money, your currencies.</h3>
            <p>
              Convert between your available City Bank accounts using our
              currency services.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
