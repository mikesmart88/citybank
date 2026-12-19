import { useMemo, useState } from "react";
import { useData } from "../../../hooks/UseData";
import { Url } from "../../../../env.config";
import CustomImage from "../../../Components/Images/CustomImage";
import BackButton from "../../../Components/Buttons/BackButton";

export default function AccountStatement() {
  const { userdata, useraccount, transactions } = useData();

  const [period, setPeriod] = useState("30");

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase();
  };

  const fullName = `${userdata?.first_name || ""} ${userdata?.last_name || ""}`.trim();

  const statementTransactions = useMemo(() => {
    if (!Array.isArray(transactions)) return [];

    const now = new Date();
    const startDate = new Date();

    if (period === "30") {
      startDate.setDate(now.getDate() - 30);
    } else if (period === "90") {
      startDate.setDate(now.getDate() - 90);
    } else if (period === "365") {
      startDate.setDate(now.getDate() - 365);
    } else {
      startDate.setTime(0);
      startDate.setMonth(0);
    }

    return transactions.filter((transaction) => {
      const transactionDate = new Date(
        transaction.created_at || transaction.date
      );

      return (
        !Number.isNaN(transactionDate.getTime()) &&
        transactionDate >= startDate &&
        transactionDate <= now
      );
    });
  }, [transactions, period]);

  const formatAmount = (transaction) => {
    const sign = transaction.currencySign || transaction.currency_sign || "";
    const amount = Number(transaction.amount || 0);

    return `${sign}${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleDownload = () => {
    window.print();
  };

  const account = useraccount?.accounts?.find(
    (item) => item.is_active === true
  ) || useraccount?.accounts?.[0];

  return (
    <main className="city-dashboard-main city-account-statement">
      <div className="city-statement-header">
        <div>
          <span className="city-statement-eyebrow">
            ACCOUNT MANAGEMENT
          </span>
          <h2>Account Statement</h2>
          <p>
            View your account activity and prepare your financial statement.
          </p>
        </div>

        <button
          className="city-statement-download"
          onClick={handleDownload}
          type="button"
        >
          <i className="ri-download-2-line"></i>
          Download Statement
        </button>
      </div>

      <section className="city-statement-profile">
        <div className="city-statement-profile-main">
          <div className="city-statement-avatar">
            {userdata?.avatarUrl ? (
              <CustomImage source={`${Url}${userdata.avatarUrl}`} />
            ) : (
              <span>
                {getInitials(userdata?.first_name, userdata?.last_name) || "CB"}
              </span>
            )}
          </div>

          <div>
            <span className="city-statement-label">ACCOUNT HOLDER</span>
            <h3>{fullName || "City Bank Customer"}</h3>
            <p>{userdata?.email || "Account statement"}</p>
          </div>
        </div>

        <div className="city-statement-account-info">
          <span className="city-statement-label">ACCOUNT TYPE</span>
          <strong>
            {account?.currencyName || account?.currency || "City Bank Account"}
          </strong>
          <span>
            {account?.country || "Account holder"}
          </span>
        </div>
      </section>

      <section className="city-statement-content">
        <div className="city-statement-content-header">
          <div>
            <h3>Statement overview</h3>
            <p>Your recent account activity.</p>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            aria-label="Statement period"
          >
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last 12 months</option>
            <option value="all">This year</option>
          </select>
        </div>

        <div className="city-statement-summary">
          <div>
            <span>Statement period</span>
            <strong>
              {period === "30"
                ? "Last 30 days"
                : period === "90"
                ? "Last 90 days"
                : period === "365"
                ? "Last 12 months"
                : "This year"}
            </strong>
          </div>

          <div>
            <span>Total transactions</span>
            <strong>{statementTransactions.length}</strong>
          </div>

          <div>
            <span>Statement generated</span>
            <strong>
              {new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </strong>
          </div>
        </div>

        <div className="city-statement-transactions">
          <div className="city-statement-table-heading">
            <h3>Transaction history</h3>
            <span>{statementTransactions.length} records</span>
          </div>

          {statementTransactions.length > 0 ? (
            <div className="city-statement-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Reference</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {statementTransactions.map((transaction, index) => {
                    const isCredit =
                      String(transaction.transaction_type || transaction.type)
                        .toLowerCase() === "credit";

                    return (
                      <tr
                        key={
                          transaction.id ||
                          transaction.reference ||
                          index
                        }
                      >
                        <td>
                          <strong>
                            {transaction.description ||
                              transaction.destination ||
                              transaction.type ||
                              "Account transaction"}
                          </strong>
                        </td>

                        <td>
                          {transaction.reference ||
                            transaction.id ||
                            "—"}
                        </td>

                        <td>
                          {formatDate(
                            transaction.created_at || transaction.date
                          )}
                        </td>

                        <td>
                          <span
                            className={`city-statement-status ${String(
                              transaction.status || "unknown"
                            ).toLowerCase()}`}
                          >
                            {transaction.status || "Unknown"}
                          </span>
                        </td>

                        <td
                          className={
                            isCredit
                              ? "city-statement-credit"
                              : "city-statement-debit"
                          }
                        >
                          {isCredit ? "+" : "-"}
                          {formatAmount(transaction)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="city-statement-empty">
              <div>
                <i className="ri-file-list-3-line"></i>
              </div>
              <h4>No transactions found</h4>
              <p>
                There are no transactions available for the selected
                statement period.
              </p>
            </div>
          )}
        </div>

        <div className="city-statement-footer">
          <i className="ri-shield-check-line"></i>
          <span>
            Keep your financial records secure. Your statement contains
            confidential account information.
          </span>
        </div>
      </section>
    </main>
  );
}