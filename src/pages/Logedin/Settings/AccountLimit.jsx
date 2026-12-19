import { useData } from "../../../hooks/UseData";
import BackButton from "../../../Components/Buttons/BackButton";

export default function AccountLimit() {
  const { limits } = useData();

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const getUsage = (value, max) =>
    Math.min((Number(value || 0) / max) * 100, 100);

  const limitSections = [
    {
      title: "Withdrawal limits",
      description: "Monitor your daily and monthly withdrawal activity.",
      icon: "arrow-up-right",
      type: "withdrawals",
      items: [
        {
          label: "Daily withdrawal limit",
          max: 10000,
          period: "Resets every day",
        },
        {
          label: "Monthly withdrawal limit",
          max: 10000000,
          period: "Resets every month",
        },
      ],
    },
    {
      title: "Deposit limits",
      description: "Your account currently has no deposit restrictions.",
      icon: "arrow-down-left",
      type: "deposits",
      unlimited: true,
      items: [
        {
          label: "Daily deposit limit",
          period: "No daily restriction",
        },
        {
          label: "Monthly deposit limit",
          period: "No monthly restriction",
        },
      ],
    },
    {
      title: "Card limits",
      description: "Keep track of your card transaction allowance.",
      icon: "credit-card",
      type: "cards",
      items: [
        {
          label: "Daily card limit",
          max: 10000,
          period: "Resets every day",
        },
        {
          label: "Monthly card limit",
          max: 10000000,
          period: "Resets every month",
        },
      ],
    },
  ];

  return (
    <main className="dashboard-main-content city-limits-page">
      <div className="city-limits-header">
        <div>
          <div className="city-limits-back">
            <BackButton />
            <span>Account overview</span>
          </div>

          <h2>Transaction limits</h2>
          <p>
            Keep track of your account limits and monitor how much you have
            used across your transactions.
          </p>
        </div>

        <div className="city-limits-header-icon">
          <i className="ri-shield-check-line"></i>
        </div>
      </div>

      <div className="city-limits-notice">
        <div className="city-limits-notice-icon">
          <i className="ri-information-line"></i>
        </div>
        <div>
          <strong>Understand your transaction limits</strong>
          <p>
            Your available limit is calculated from your transaction activity.
            Daily and monthly limits refresh automatically.
          </p>
        </div>
      </div>

      <div className="city-limits-sections">
        {limitSections.map((section) => {
          const used = Number(limits?.[section.type] || 0);

          return (
            <section className="city-limit-card" key={section.type}>
              <div className="city-limit-card-header">
                <div className="city-limit-heading">
                  <div className="city-limit-icon">
                    <i
                      className={
                        section.icon === "arrow-up-right"
                          ? "ri-arrow-up-right-line"
                          : section.icon === "arrow-down-left"
                          ? "ri-arrow-down-left-line"
                          : "ri-bank-card-line"
                      }
                    ></i>
                  </div>

                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.description}</p>
                  </div>
                </div>

                {section.unlimited && (
                  <span className="city-limit-unlimited">
                    <i className="ri-infinity-line"></i>
                    Unlimited
                  </span>
                )}
              </div>

              <div className="city-limit-items">
                {section.items.map((item) => {
                  const remaining = section.unlimited
                    ? null
                    : Math.max(item.max - used, 0);

                  const percentage = section.unlimited
                    ? 0
                    : getUsage(used, item.max);

                  return (
                    <div
                      className="city-limit-item"
                      key={item.label}
                    >
                      <div className="city-limit-item-top">
                        <div>
                          <h4>{item.label}</h4>
                          <span>{item.period}</span>
                        </div>

                        {section.unlimited ? (
                          <strong className="city-limit-unlimited-text">
                            Unlimited
                          </strong>
                        ) : (
                          <strong>
                            {formatAmount(item.max)}
                          </strong>
                        )}
                      </div>

                      {section.unlimited ? (
                        <div className="city-limit-unlimited-track">
                          <div></div>
                        </div>
                      ) : (
                        <>
                          <div className="city-limit-progress-track">
                            <div
                              className={`city-limit-progress-fill ${
                                percentage >= 90 ? "near-limit" : ""
                              }`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>

                          <div className="city-limit-item-bottom">
                            <span>
                              <strong>{percentage.toFixed(1)}%</strong> used
                            </span>

                            <span>
                              <strong>{formatAmount(remaining)}</strong>{" "}
                              remaining
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              {!section.unlimited && (
                <div className="city-limit-usage">
                  <i className="ri-bar-chart-line"></i>
                  <span>
                    Total recorded usage:{" "}
                    <strong>{formatAmount(used)}</strong>
                  </span>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="city-limits-footer">
        <i className="ri-lock-line"></i>
        <p>
          Your transaction limits help protect your account and maintain
          secure banking activity. Contact support if you need assistance
          understanding your limits.
        </p>
      </div>
    </main>
  );
}