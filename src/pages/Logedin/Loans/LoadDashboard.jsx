import { useState } from "react";
import { useData } from "../../../hooks/UseData";
import { useNavigate } from "react-router";
import CustomImage from "../../../Components/Images/CustomImage";

export default function ApplyLoans() {
  const {
    userdata,
    useraccount,
    transactions,
    supportData
  } = useData();

  const navigate = useNavigate();
  const [showBal, setShowBal] = useState(true);

  // Connect this to your actual loan data when available.
  const loanTransactions = [];
  const totalLoanBalance = 0;

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <main className="city-dashboard-main city-loans-page">

      <div className="city-loans-header">
        <div>
          <span className="city-loans-eyebrow">CITY BANK FINANCIAL SERVICES</span>
          <h2>Loans & Grants</h2>
          <p>
            Access financial support to achieve your personal and business goals.
          </p>
        </div>

        <button
          className="city-loan-apply-btn"
          onClick={() => navigate("/loans/application/")}
        >
          <i className="ri-add-line"></i>
          Apply for a loan
        </button>
      </div>

      <section className="city-loan-hero">
        <div className="city-loan-hero-content">
          <div className="city-loan-hero-label">
            <i className="ri-bank-line"></i>
            YOUR LOAN OVERVIEW
          </div>

          <span className="city-loan-balance-label">
            Total outstanding loan balance
          </span>

          <div className="city-loan-balance">
            <span>$</span>
            <strong>
              {showBal ? formatAmount(totalLoanBalance) : "*****"}
            </strong>

            <button
              type="button"
              onClick={() => setShowBal(prev => !prev)}
              aria-label={showBal ? "Hide balance" : "Show balance"}
            >
              <i className={showBal ? "ri-eye-off-line" : "ri-eye-line"}></i>
            </button>
          </div>

          <p>
            Your outstanding loan obligations will appear here once you have
            an active loan.
          </p>

          <button
            className="city-loan-hero-btn"
            onClick={() => navigate("/loans/application/")}
          >
            Explore loan options
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>

        <div className="city-loan-hero-art">
          <div className="city-loan-art-circle circle-one"></div>
          <div className="city-loan-art-circle circle-two"></div>

          <div className="city-loan-art-card">
            <div className="city-loan-art-card-top">
              <span>CITY BANK</span>
              <i className="ri-shield-check-line"></i>
            </div>

            <div className="city-loan-art-icon">
              <i className="ri-hand-coin-line"></i>
            </div>

            <strong>Financial growth</strong>
            <small>Move forward with confidence.</small>
          </div>
        </div>
      </section>

      <section className="city-loan-benefits">
        <div className="city-loan-section-heading">
          <div>
            <h3>Financial support for your goals</h3>
            <p>Explore the benefits of financing with City Bank.</p>
          </div>
        </div>

        <div className="city-loan-benefit-grid">
          <div className="city-loan-benefit-card">
            <div className="benefit-icon blue">
              <i className="ri-time-line"></i>
            </div>
            <h4>Simple application</h4>
            <p>
              Submit your loan request through a straightforward application
              process.
            </p>
          </div>

          <div className="city-loan-benefit-card">
            <div className="benefit-icon purple">
              <i className="ri-funds-line"></i>
            </div>
            <h4>Flexible financing</h4>
            <p>
              Explore financing options designed around different financial
              needs.
            </p>
          </div>

          <div className="city-loan-benefit-card">
            <div className="benefit-icon green">
              <i className="ri-customer-service-2-line"></i>
            </div>
            <h4>Dedicated support</h4>
            <p>
              Get assistance throughout your loan application journey.
            </p>
          </div>
        </div>
      </section>

      <section className="city-loan-transactions">
        <div className="city-loan-section-heading">
          <div>
            <h3>Loan transactions</h3>
            <p>
              Keep track of your loan disbursements, repayments and activity.
            </p>
          </div>

          <span className="city-loan-record-count">
            {loanTransactions.length} records
          </span>
        </div>

        {loanTransactions.length > 0 ? (
          <div className="city-loan-table">
            {/* Connect your loan transaction table here when loan data is available. */}
          </div>
        ) : (
          <div className="city-loan-empty">
            <div className="city-loan-empty-icon">
              <i className="ri-file-list-3-line"></i>
            </div>

            <h4>No loan activity yet</h4>

            <p>
              You don't have any loan transactions at the moment. Once you
              receive a loan, your disbursements and repayments will appear here.
            </p>

            <button
              onClick={() => navigate("/loans/application/")}
              className="city-loan-empty-btn"
            >
              Start a loan application
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        )}
      </section>

      <section className="city-loan-help">
        <div className="city-loan-help-icon">
          <i className="ri-question-answer-line"></i>
        </div>

        <div>
          <h4>Need help with a loan?</h4>
          <p>
            Contact our support team if you have questions about loan
            applications, repayments or eligibility.
          </p>
        </div>

        <button onClick={() => navigate("/support/")}>
          Contact support
          <i className="ri-arrow-right-line"></i>
        </button>
      </section>

    </main>
  );
}