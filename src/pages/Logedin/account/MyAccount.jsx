
import React, { useEffect, useState } from "react";
import { useData } from "../../../hooks/UseData";
import { Link, useNavigate } from "react-router";
import Icon from "../../../Components/Icons/Icon";
import { useAlert } from "../../../contexts/AlertContext";

export default function Accounts() {
  const { useraccount, transactions, userdata } = useData();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const [accountshow, setAccountShow] = useState("accounts");
  const [transactionType, setTransactionType] = useState("all");
  const [accountMert, setAccountMert] = useState(null);
  const [currentTransaction, setCurrentTransaction] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const accounts = useraccount?.accounts || [];

  useEffect(() => {
    setCurrentTransaction(transactions || []);
  }, [transactions]);

  const activeAccounts = accounts.filter(
    (account) => account.is_active === true
  );

  const formatBalance = (balance) =>
    Number(balance || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const formatDate = (date) => {
    if (!date) return "Unavailable";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Unavailable";

    return parsed.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleAccountClick = (account) => {
    if (!account.is_active) {
      showAlert({
        type: "info",
        message: "This account is currently disabled.",
      });
      return;
    }

    setAccountMert(account);
    setAccountShow("single");
  };

  const handleFilter = (status) => {
    setTransactionType(status);

    if (status === "all") {
      setCurrentTransaction(transactions || []);
      return;
    }

    setCurrentTransaction(
      (transactions || []).filter(
        (transaction) => transaction.status?.toLowerCase() === status
      )
    );
  };

  const openAccountDetails = () => {
    setCopied(false);
    setShowDetails(true);
  };

  const closeAccountDetails = () => {
    setShowDetails(false);
    setCopied(false);
  };

  const copyAccountNumber = async () => {
    if (!accountMert?.accountNumber) return;

    try {
      await navigator.clipboard.writeText(
        String(accountMert.accountNumber)
      );

      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      showAlert({
        type: "error",
        message: "Unable to copy account number.",
      });
    }
  };

  const transactionFilters = [
    { label: "All transactions", value: "all" },
    { label: "Successful", value: "success" },
    { label: "Pending", value: "pending" },
    { label: "Failed", value: "failed" },
  ];

  return (
    <main className="city-accounts">

      {/* Account details modal */}
      {showDetails && accountMert && (
        <div
          className="city-account-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeAccountDetails();
            }
          }}
        >
          <div
            className="city-account-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-modal-title"
          >
            <div className="account-modal-header">
              <div>
                <span>ACCOUNT INFORMATION</span>
                <h2 id="account-modal-title">Account details</h2>
              </div>

              <button
                type="button"
                onClick={closeAccountDetails}
                aria-label="Close account details"
              >
                <Icon name="LuX" />
              </button>
            </div>

            <div className="account-modal-banner">
              <div className="modal-currency-icon">
                {accountMert.currencycode || "CC"}
              </div>

              <div>
                <span>{accountMert.currencyName}</span>
                <strong>{accountMert.country}</strong>
              </div>

              <span className="modal-active-status">
                <span />
                Active
              </span>
            </div>

            <div className="modal-balance-section">
              <span>AVAILABLE ACCOUNT BALANCE</span>
              <h3>
                {formatBalance(accountMert.balance)}
                <small>{accountMert.currencycode}</small>
              </h3>
            </div>

            <div className="modal-details-list">
              <div className="modal-detail-item">
                <div>
                  <span>Account holder</span>
                  <strong>
                    {userdata?.first_name || ""}{" "}
                    {userdata?.last_name || ""}
                  </strong>
                </div>
                <Icon name="LuUserRound" />
              </div>

              <div className="modal-detail-item">
                <div>
                  <span>Account number</span>
                  <strong>{accountMert.accountNumber || "Unavailable"}</strong>
                </div>

                <button
                  type="button"
                  onClick={copyAccountNumber}
                  disabled={!accountMert.accountNumber}
                  aria-label="Copy account number"
                >
                  <Icon name={copied ? "LuCheck" : "LuCopy"} />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="modal-detail-item">
                <div>
                  <span>Account currency</span>
                  <strong>
                    {accountMert.currencyName} ({accountMert.currencycode})
                  </strong>
                </div>
                <Icon name="LuCoins" />
              </div>

              <div className="modal-detail-item">
                <div>
                  <span>Country</span>
                  <strong>{accountMert.country}</strong>
                </div>
                <Icon name="LuGlobe2" />
              </div>

              <div className="modal-detail-item">
                <div>
                  <span>Date opened</span>
                  <strong>{formatDate(accountMert.created_at)}</strong>
                </div>
                <Icon name="LuCalendarDays" />
              </div>

              <div className="modal-detail-item">
                <div>
                  <span>Account status</span>
                  <strong className="modal-status-text">Active</strong>
                </div>
                <Icon name="LuShieldCheck" />
              </div>
            </div>

            <div className="account-modal-footer">
              <Icon name="LuShieldCheck" />
              Your account information is securely displayed.
            </div>

            <button
              type="button"
              className="account-modal-done"
              onClick={closeAccountDetails}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Page heading */}
      <section className="accounts-heading">
        <div>
          <span className="accounts-eyebrow">CITY BANKING</span>
          <h1>Accounts</h1>
          <p>
            Manage your accounts, explore currencies and monitor your balances.
          </p>
        </div>

        <button
          className="create-account-button"
          onClick={() => navigate("/account/create/new/")}
        >
          <Icon name="LuPlus" />
          Create account
        </button>
      </section>

      {/* Summary */}
      <section className="accounts-summary">
        <div className="accounts-summary-card">
          <span className="summary-icon blue">
            <Icon name="LuWallet" />
          </span>
          <div>
            <span>Total accounts</span>
            <strong>{accounts.length}</strong>
          </div>
        </div>

        <div className="accounts-summary-card">
          <span className="summary-icon green">
            <Icon name="LuShieldCheck" />
          </span>
          <div>
            <span>Active accounts</span>
            <strong>{activeAccounts.length}</strong>
          </div>
        </div>

        <div className="accounts-summary-card">
          <span className="summary-icon purple">
            <Icon name="LuGlobe2" />
          </span>
          <div>
            <span>Available currencies</span>
            <strong>
              {new Set(
                accounts.map((account) => account.currencycode).filter(Boolean)
              ).size}
            </strong>
          </div>
        </div>
      </section>

      {/* Account navigation */}
      <div className="accounts-content-heading">
        <div>
          <h2>Your accounts</h2>
          <p>All your City Bank accounts in one place.</p>
        </div>

        <div className="accounts-view-tabs">
          <button
            className={accountshow === "accounts" ? "active" : ""}
            onClick={() => setAccountShow("accounts")}
          >
            <Icon name="LuGrid2" />
            All accounts
          </button>

          <button
            className={accountshow === "single" ? "active" : ""}
            disabled={!accountMert}
            onClick={() => setAccountShow("single")}
          >
            <Icon name="LuCreditCard" />
            Account details
          </button>
        </div>
      </div>

      {/* Multiple accounts */}
      {accountshow === "accounts" ? (
        <section className="city-account-grid">
          {accounts.map((account, index) => (
            <button
              type="button"
              key={account.accountNumber || index}
              className={`city-account-card ${
                account.is_active ? "" : "disabled-account"
              }`}
              onClick={() => handleAccountClick(account)}
            >
              <div className="city-account-card-top">
                <span className="currency-symbol">
                  {account.currencycode || "CC"}
                </span>

                <span className={`account-status ${
                  account.is_active ? "active" : "disabled"
                }`}>
                  <span />
                  {account.is_active ? "Active" : "Disabled"}
                </span>
              </div>

              <div className="city-account-balance">
                <span>Available balance</span>
                <h3>
                  {formatBalance(account.balance)}
                  <small>{account.currencycode}</small>
                </h3>
              </div>

              <div className="city-account-card-divider" />

              <div className="city-account-card-bottom">
                <div>
                  <strong>{account.currencyName}</strong>
                  <span>{account.country}</span>
                </div>

                <span className="account-open-arrow">
                  <Icon name="LuArrowUpRight" />
                </span>
              </div>
            </button>
          ))}

          <button
            type="button"
            className="new-account-card"
            onClick={() => navigate("/account/create/new/")}
          >
            <span className="new-account-icon">
              <Icon name="LuPlus" />
            </span>
            <strong>Create another account</strong>
            <span>Open an account in another currency.</span>
            <span className="new-account-link">
              Get started <Icon name="LuArrowRight" />
            </span>
          </button>

          {accounts.length === 0 && (
            <div className="accounts-empty">
              <Icon name="LuWallet" />
              <h3>No accounts available</h3>
              <p>Create your first account to get started with City Bank.</p>
              <button onClick={() => navigate("/account/create/new/")}>
                Create account
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="selected-account-section">
          {accountMert && (
            <div className="selected-account-card">
              <div className="selected-account-top">
                <span className="currency-symbol">
                  {accountMert.currencycode || "CC"}
                </span>

                <span className="account-status active">
                  <span />
                  Active account
                </span>
              </div>

              <span className="selected-account-label">
                AVAILABLE BALANCE
              </span>

              <h2>
                {formatBalance(accountMert.balance)}
                <small>{accountMert.currencycode}</small>
              </h2>

              <div className="selected-account-information">
                <div>
                  <span>Account name</span>
                  <strong>{accountMert.currencyName}</strong>
                </div>

                <div>
                  <span>Country</span>
                  <strong>{accountMert.country}</strong>
                </div>

                <div>
                  <span>Account number</span>
                  <strong>{accountMert.accountNumber}</strong>
                </div>

                <div>
                  <span>Date created</span>
                  <strong>{formatDate(accountMert.created_at)}</strong>
                </div>
              </div>

              <button
                className="view-account-details"
                onClick={openAccountDetails}
              >
                View full account details
                <Icon name="LuArrowUpRight" />
              </button>
            </div>
          )}

          <button
            className="back-to-accounts"
            onClick={() => setAccountShow("accounts")}
          >
            <Icon name="LuArrowLeft" />
            Back to all accounts
          </button>
        </section>
      )}

      {/* Transactions */}
      <section className="accounts-transactions">
        <div className="accounts-transactions-heading">
          <div>
            <span className="accounts-eyebrow">ACCOUNT ACTIVITY</span>
            <h2>Transaction history</h2>
            <p>Review and track your account transactions.</p>
          </div>

          <Link to="/transactions/">
            View all <Icon name="LuArrowUpRight" />
          </Link>
        </div>

        <div className="transaction-filter-tabs">
          {transactionFilters.map((filter) => (
            <button
              key={filter.value}
              className={
                transactionType === filter.value ? "active" : ""
              }
              onClick={() => handleFilter(filter.value)}
            >
              {filter.label}
              {filter.value === "all" && (
                <span>{(transactions || []).length}</span>
              )}
            </button>
          ))}
        </div>

        <div className="city-transaction-list">
          {currentTransaction.length > 0 ? (
            currentTransaction.map((transaction, index) => (
              <div
                className="city-transaction-row"
                key={transaction.id || transaction.reference || index}
              >
                <span className={`city-transaction-icon ${
                  transaction.transaction_type === "credit"
                    ? "credit"
                    : "debit"
                }`}>
                  <Icon
                    name={
                      transaction.transaction_type === "credit"
                        ? "LuArrowDownLeft"
                        : "LuArrowUpRight"
                    }
                  />
                </span>

                <div className="city-transaction-info">
                  <strong>
                    {transaction.description ||
                      transaction.reference ||
                      "Account transaction"}
                  </strong>
                  <span>
                    {formatDate(
                      transaction.created_at || transaction.date
                    )}
                  </span>
                </div>

                <div className="city-transaction-value">
                  <strong>
                    {transaction.transaction_type === "credit" ? "+" : "-"}
                    {formatBalance(transaction.amount)}
                  </strong>

                  <span className={`transaction-status ${
                    (transaction.status || "pending").toLowerCase()
                  }`}>
                    {transaction.status || "Pending"}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="accounts-empty-transactions">
              <span><Icon name="LuReceiptText" /></span>
              <h3>No transactions yet</h3>
              <p>
                There are no transactions available for this filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
