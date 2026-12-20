
import React, { useState } from "react";
import { useData } from "../../../hooks/UseData";
import { getFormattedDate } from "../../../helpers/date";
import { Link, useNavigate } from "react-router";
import Icon from "../../../Components/Icons/Icon";
import { useLoader } from "../../../contexts/LoaderContext";
// import PaymentChoiceModal from "../../../Components/Cards/PaymentChioceCard";

export default function Dashboard() {

  const {
    userdata,
    useraccount,
    transactions,
  } = useData();

  const { showLoader } = useLoader();
  const navigate = useNavigate();

  const [showAdd, setShowAdd] = useState(false);
  const [showBal, setShowBal] = useState(true);

  const user_isValid = userdata?.isVerifiedCompleted == 5;

  if (!userdata) {
    showLoader();
    return null;
  }

  const limitedTransaction = (transactions || []).slice(0, 5);

  const balance = Number(useraccount?.total_balance_usd || 0);

  const quickActions = [
    {
      icon: "LuArrowUpRight",
      label: "Send Money",
      description: "Transfer money securely.",
      to: "/dashboard/funds/send/",
    },
    {
      icon: "LuArrowDownLeft",
      label: "Receive Money",
      description: "Receive payments into your account.",
      to: "/accounts/",
    },
    {
      icon: "MdOutlineCurrencyExchange",
      label: "Convert Funds",
      description: "Convert funds from one account to the other",
      to: "/dashboad/funds/convert/",
    },
    {
      icon: "LuCreditCard",
      label: "Cards",
      description: "Manage your virtual cards.",
      to: "/card/",
    },
  ];

  const services = [
    {
      icon: "LuFileText",
      title: "Account Statements",
      description: "View and download your statements.",
      to: "/account/statement/",
    },
    {
      icon: "LuHandCoins",
      title: "Loans",
      description: "Explore financing options.",
      to: "/loans/apply/",
    },
    {
      icon: "LuUsers",
      title: "Referral Program",
      description: "Invite others and earn rewards.",
      to: "/referrals/",
    },
    {
      icon: "LuCirclePercent",
      title: "Discounts",
      description: "Discover available transaction discounts.",
      to: "/referrals/",
    },
  ];

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <main className="city-dashboard">

      {/* {showAdd && (
        <PaymentChoiceModal
          onclose={() => setShowAdd(false)}
          open={true}
        />
      )} */}

      {/* Welcome section */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-date">{getFormattedDate()}</span>

          <h1>
            Welcome back, {userdata?.first_name || "there"}.
          </h1>

          <p>
            Here's what's happening with your finances today.
          </p>
        </div>

        <button
          className="dashboard-help-button"
          onClick={() => navigate("/support/")}
        >
          <Icon name="LuHeadset" />
          <span>Help & Support</span>
        </button>
      </section>

      {/* Verification notification */}
      {!user_isValid && (
        <section className="verification-notice">
          <div className="verification-icon">
            <Icon name="LuShieldAlert" />
          </div>

          <div className="verification-message">
            <strong>Complete your account verification</strong>
            <p>
              Your account setup is not complete. Verify your identity
              to unlock the full range of City Bank services.
            </p>
          </div>

          <button
            onClick={() => navigate("/account/verification/kyc/")}
          >
            Complete verification
            <Icon name="LuArrowUpRight" />
          </button>
        </section>
      )}

      {/* Account balance */}
      <section className="account-overview">
        <div className="account-overview-top">
          <div>
            <span className="overview-label">TOTAL ACCOUNT BALANCE</span>
            <span className="overview-subtitle">
              Your available funds
            </span>
          </div>

          <span className="account-status">
            <span />
            Account overview
          </span>
        </div>

        <div className="account-balance">
          <div>
            <span className="balance-currency">USD</span>

            <h2>
              {showBal
                ? formatAmount(balance)
                : "••••••••"}
            </h2>
          </div>

          <button
            className="balance-visibility"
            onClick={() => setShowBal((prev) => !prev)}
            aria-label="Toggle balance visibility"
          >
            <Icon name={showBal ? "LuEyeOff" : "LuEye"} />
          </button>
        </div>

        <div className="account-overview-divider" />

        <div className="account-overview-actions">
          <button onClick={() => navigate("/dashboard/funds/top_up/")}>
            <Icon name="LuPlus" />
            Add money
          </button>

          <button onClick={() => navigate("/dashboard/funds/send/")}>
            <Icon name="LuArrowUpRight" />
            Transfer money
          </button>

          <button onClick={() => navigate("/transactions/")}>
            <Icon name="LuHistory" />
            Transactions
          </button>
        </div>
      </section>

      {/* Quick actions */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="section-eyebrow">YOUR BANKING</span>
            <h2>Quick access</h2>
            <p>Everything you need, just a click away.</p>
          </div>
        </div>

        <div className="banking-actions-grid">
          {quickActions.map((action) => (
            <Link
              to={action.to}
              className="banking-action"
              key={action.label}
            >
              <span className="banking-action-icon">
                <Icon name={action.icon} />
              </span>

              <div>
                <h3>{action.label}</h3>
                <p>{action.description}</p>
              </div>

              <Icon name="LuArrowUpRight" />
            </Link>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE CITY BANK</span>
            <h2>Financial services</h2>
            <p>Discover more ways to manage your money.</p>
          </div>
        </div>

        <div className="financial-services-grid">
          {services.map((service) => (
            <Link
              to={service.to}
              className="financial-service"
              key={service.title}
            >
              <div className="financial-service-icon">
                <Icon name={service.icon} />
              </div>

              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <Icon name="LuChevronRight" />
            </Link>
          ))}
        </div>
      </section>

      {/* Transactions */}
      <section className="dashboard-section recent-transactions">
        <div className="dashboard-section-heading transaction-heading">
          <div>
            <span className="section-eyebrow">ACCOUNT ACTIVITY</span>
            <h2>Recent transactions</h2>
            <p>Your latest account activity at a glance.</p>
          </div>

          <Link to="/transactions/" className="view-transactions">
            View all
            <Icon name="LuArrowUpRight" />
          </Link>
        </div>

        <div className="transactions-container">
          {limitedTransaction.length > 0 ? (
            <div className="bank-transactions-table">
              {limitedTransaction.map((transaction, index) => (
                <div
                  className="bank-transaction-row"
                  key={transaction.id || index}
                >
                  <div className="transaction-description">
                    <span className="transaction-icon">
                      <Icon
                        name={
                          transaction.transaction_type === "credit"
                            ? "LuArrowDownLeft"
                            : "LuArrowUpRight"
                        }
                      />
                    </span>

                    <div>
                      <strong>
                        {transaction.description ||
                          transaction.reference ||
                          "Bank transaction"}
                      </strong>

                      <span>
                        {transaction.created_at
                          ? new Date(transaction.created_at).toLocaleDateString()
                          : "Recent activity"}
                      </span>
                    </div>
                  </div>

                  <div className="transaction-amount">
                    <strong>
                      {transaction.transaction_type === "credit" ? "+" : "-"}
                      {showBal
                        ? formatAmount(transaction.amount)
                        : "••••"}
                    </strong>

                    <span className={`transaction-status ${(
                      transaction.status || "pending"
                    ).toLowerCase()}`}>
                      {transaction.status || "Pending"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-transactions">
              <span>
                <Icon name="LuReceiptText" />
              </span>
              <h3>No transactions yet</h3>
              <p>
                Your recent account activity will appear here when
                you start making transactions.
              </p>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
