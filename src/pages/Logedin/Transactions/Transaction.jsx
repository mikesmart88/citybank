
import { useEffect, useMemo, useState } from "react";
import { useData } from "../../../hooks/UseData";
import Icon from "../../../Components/Icons/Icon";

const filters = [
  { label: "All transactions", value: "all" },
  { label: "Successful", value: "success" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" },
];

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (value) => {
  const amount = Number(value);

  if (Number.isNaN(amount)) return value ?? "—";

  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const getTransactionTitle = (transaction) => {
  return (
    transaction.description ||
    transaction.reference ||
    (transaction.transaction_type === "credit"
      ? "Money received"
      : "Money sent")
  );
};

const getTransactionIcon = (transaction) => {
  return transaction.transaction_type === "credit"
    ? "LuArrowDownLeft"
    : "LuArrowUpRight";
};

export default function Transaction() {
  const { transactions } = useData();

  const [transactionType, setTransactionType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentTransaction, setCurrentTransaction] = useState([]);

  useEffect(() => {
    setCurrentTransaction(transactions || []);
  }, [transactions]);

  const transactionStats = useMemo(() => {
    const records = transactions || [];

    return {
      total: records.length,
      successful: records.filter(
        (tx) => tx.status?.toLowerCase() === "success"
      ).length,
      pending: records.filter(
        (tx) => tx.status?.toLowerCase() === "pending"
      ).length,
      failed: records.filter(
        (tx) => tx.status?.toLowerCase() === "failed"
      ).length,
    };
  }, [transactions]);

  const handleFilter = (status) => {
    setTransactionType(status);

    if (status === "all") {
      setCurrentTransaction(transactions || []);
      return;
    }

    setCurrentTransaction(
      (transactions || []).filter(
        (tx) => tx.status?.toLowerCase() === status
      )
    );
  };

  const filteredTransactions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return currentTransaction;

    return currentTransaction.filter((tx) => {
      const searchableText = [
        tx.description,
        tx.reference,
        tx.transaction_type,
        tx.status,
        tx.amount,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [currentTransaction, searchTerm]);

  return (
    <main className="dashboard-main-content city-transactions">
      <header className="transactions-header">
        <div>
          <span className="transactions-eyebrow">ACCOUNT ACTIVITY</span>
          <h2>Transactions</h2>
          <p>
            View, search and manage all your account transactions in one place.
          </p>
        </div>

        <div className="transactions-header-icon">
          <Icon name="LuArrowLeftRight" />
        </div>
      </header>

      <section className="transaction-overview">
        <div className="transaction-overview-card total">
          <div className="overview-card-top">
            <span>Total transactions</span>
            <span className="overview-icon">
              <Icon name="LuArrowLeftRight" />
            </span>
          </div>
          <h3>{transactionStats.total.toLocaleString()}</h3>
          <p>Your complete transaction history</p>
        </div>

        <div className="transaction-overview-card">
          <div className="overview-card-top">
            <span>Successful</span>
            <span className="overview-icon success">
              <Icon name="LuCheckCircle2" />
            </span>
          </div>
          <h3>{transactionStats.successful.toLocaleString()}</h3>
          <p>Successfully completed</p>
        </div>

        <div className="transaction-overview-card">
          <div className="overview-card-top">
            <span>Pending</span>
            <span className="overview-icon pending">
              <Icon name="LuClock3" />
            </span>
          </div>
          <h3>{transactionStats.pending.toLocaleString()}</h3>
          <p>Awaiting confirmation</p>
        </div>

        <div className="transaction-overview-card">
          <div className="overview-card-top">
            <span>Failed</span>
            <span className="overview-icon failed">
              <Icon name="LuXCircle" />
            </span>
          </div>
          <h3>{transactionStats.failed.toLocaleString()}</h3>
          <p>Unsuccessful transactions</p>
        </div>
      </section>

      <section className="transaction-history">
        <div className="transaction-history-heading">
          <div>
            <h3>Transaction history</h3>
            <p>Review the details of your recent activity.</p>
          </div>

          <div className="transaction-search">
            <Icon name="LuSearch" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <div className="transaction-filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.value}
              className={
                transactionType === filter.value ? "active" : ""
              }
              onClick={() => handleFilter(filter.value)}
            >
              {filter.label}

              <span>
                {filter.value === "all"
                  ? transactionStats.total
                  : transactionStats[
                      filter.value === "success"
                        ? "successful"
                        : filter.value
                    ]}
              </span>
            </button>
          ))}
        </div>

        {filteredTransactions.length > 0 ? (
          <div className="transaction-list">
            <div className="transaction-list-header">
              <span>TRANSACTION</span>
              <span>REFERENCE</span>
              <span>DATE</span>
              <span>AMOUNT</span>
              <span>STATUS</span>
            </div>

            {filteredTransactions.map((transaction, index) => {
              const isCredit =
                transaction.transaction_type === "credit";

              const status = transaction.status?.toLowerCase() || "unknown";

              return (
                <div
                  className="transaction-list-row"
                  key={transaction.id || transaction.reference || index}
                >
                  <div className="transaction-main-info">
                    <span
                      className={`transaction-type-icon ${
                        isCredit ? "credit" : "debit"
                      }`}
                    >
                      <Icon name={getTransactionIcon(transaction)} />
                    </span>

                    <div>
                      <strong>{getTransactionTitle(transaction)}</strong>
                      <small>
                        {isCredit ? "Money received" : "Money sent"}
                      </small>
                    </div>
                  </div>

                  <span className="transaction-reference">
                    {transaction.destination || "—"}
                  </span>

                  <span className="transaction-date">
                    {formatDate(
                      transaction.created_at || transaction.date
                    )}
                  </span>

                  <strong
                    className={`transaction-amount ${
                      isCredit ? "credit" : "debit"
                    }`}
                  >
                    {isCredit ? "+" : "-"}
                    {transaction.currency_symbol ||
                      transaction.currency_icon ||
                      ""}
                    {formatAmount(transaction.amount)}
                  </strong>

                  <span className={`transaction-status ${status}`}>
                    <i />
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="transaction-empty">
            <div className="transaction-empty-icon">
              <Icon name="LuReceiptText" />
            </div>

            <h3>
              {searchTerm
                ? "No matching transactions"
                : transactionType === "all"
                ? "No transactions yet"
                : `No ${transactionType} transactions`}
            </h3>

            <p>
              {searchTerm
                ? "Try another search term to find the transaction you're looking for."
                : "Your transaction activity will appear here once you start using your account."}
            </p>

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
              >
                Clear search
              </button>
            )}
          </div>
        )}

        <div className="transaction-list-footer">
          Showing <strong>{filteredTransactions.length}</strong> of{" "}
          <strong>{transactionStats.total}</strong> transactions
        </div>
      </section>
    </main>
  );
}
