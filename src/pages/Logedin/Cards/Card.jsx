
import { useEffect, useState } from "react";
import { useData } from "../../../hooks/UseData";
import Icon from "../../../Components/Icons/Icon";
import {
  UpdateCardFreeze,
  DeleteCard,
  CreateCard,
} from "../../../services/CardServices";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import { useNavigate } from "react-router";

const transactionFilters = [
  { label: "All", value: "all" },
  { label: "Successful", value: "success" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" },
];

const formatAmount = (value) => {
  const amount = Number(value || 0);

  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getCardExpiry = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return `${String(date.getMonth() + 1).padStart(2, "0")}/${String(
    date.getFullYear()
  ).slice(-2)}`;
};

const maskCardNumber = (value) => {
  if (!value) return "•••• •••• •••• ••••";

  return `•••• •••• •••• ${String(value).slice(-4)}`;
};

const getTransactionTitle = (transaction) => {
  return (
    transaction.description ||
    transaction.reference ||
    (transaction.transaction_type === "credit"
      ? "Card refund"
      : "Card payment")
  );
};

export default function Card() {
  const { cardData, cardTransactions, userdata } = useData();
  const { showAlert } = useAlert();
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const [carddata, setCardData] = useState(null);
  const [cardFrozen, setCardFrozen] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState([]);
  const [transactionType, setTransactionType] = useState("all");

  const [showDetails, setShowDetails] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);


  useEffect(() => {
    setCardData(cardData || null);
    setCardFrozen(Boolean(cardData?.frozen));
  }, [cardData]);

  useEffect(() => {
    setCurrentTransaction(cardTransactions || []);
  }, [cardTransactions]);

  const hasCard =
    carddata && Object.keys(carddata).length > 0;

  const handleFilter = (status) => {
    setTransactionType(status);

    if (status === "all") {
      setCurrentTransaction(cardTransactions || []);
      return;
    }

    setCurrentTransaction(
      (cardTransactions || []).filter(
        (transaction) =>
          transaction.status?.toLowerCase() === status
      )
    );
  };

  const openConfirmation = (type) => {
    if (type === "create") {
      setConfirm({
        type: "create",
        title: "Create your virtual card?",
        description:
          "Creating a new virtual card costs $3.00. You must have an available US account before continuing.",
        confirmText: "Create card",
        icon: "LuCreditCard",
      });
    }

    if (type === "delete") {
      setConfirm({
        type: "delete",
        title: "Delete this card?",
        description:
          "Are you sure you want to delete this card? Once deleted, it cannot be recovered.",
        confirmText: "Delete card",
        icon: "LuTrash2",
        danger: true,
      });
    }

    setShowConfirm(true);
  };

  const closeConfirmation = () => {
    if (actionLoading) return;

    setShowConfirm(false);
    setConfirm(null);
  };

  const createCallback = async () => {
    if (actionLoading) return;

    setActionLoading(true);
    showLoader();

    try {
      const data = await CreateCard();

      if (data) {
        setCardData(data);
        setCardFrozen(Boolean(data.frozen));
        setShowConfirm(false);
        setConfirm(null);

        showAlert({
          type: "success",
          message: data.message || "Your virtual card has been created.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to create your card. Please try again.",
      });
    } finally {
      hideLoader();
      setActionLoading(false);
    }
  };

  const deleteCallback = async () => {
    if (actionLoading) return;

    setActionLoading(true);
    showLoader();

    try {
      const data = await DeleteCard();

      if (data) {
        setCardData(null);
        setCardFrozen(false);
        setShowDetails(false);
        setShowConfirm(false);
        setConfirm(null);

        showAlert({
          type: "success",
          message: data.message || "Your card has been deleted.",
        });
      }
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to delete your card.",
      });
    } finally {
      hideLoader();
      setActionLoading(false);
    }
  };

  const handleConfirmation = () => {
    if (confirm?.type === "create") {
      createCallback();
    }

    if (confirm?.type === "delete") {
      deleteCallback();
    }
  };

  const handleCardFreeze = async () => {
    if (!carddata || actionLoading) return;

    const nextFrozenState = !cardFrozen;
    const formData = new FormData();

    formData.append("frozen", nextFrozenState);

    setActionLoading(true);
    showLoader();

    try {
      const data = await UpdateCardFreeze(formData);

      setCardFrozen(nextFrozenState);
      setCardData((previous) => ({
        ...previous,
        frozen: nextFrozenState,
      }));

      showAlert({
        type: "success",
        message:
          data?.message ||
          (nextFrozenState
            ? "Your card has been frozen."
            : "Your card has been unfrozen."),
      });
    } catch (error) {
      showAlert({
        type: "failed",
        message:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to update your card.",
      });
    } finally {
      hideLoader();
      setActionLoading(false);
    }
  };

  const expiry = getCardExpiry(carddata?.expiryDate);

  const cardType = carddata?.type?.toLowerCase();

  const cardBrand =
    cardType === "mastercard"
      ? "Mastercard"
      : cardType === "visa"
      ? "Visa"
      : cardType === "verve"
      ? "Verve"
      : carddata?.type || "Virtual card";

  return (
    <main className="dashboard-main-content city-card-page">
      <header className="city-card-header">
        <div>
          <span className="card-eyebrow">CARD MANAGEMENT</span>
          <h2>My Cards</h2>
          <p>
            Manage your virtual card, monitor spending and control your
            card security.
          </p>
        </div>

        <div className="card-header-icon">
          <Icon name="LuCreditCard" />
        </div>
      </header>

      {!hasCard ? (
        <section className="card-empty-state">
          <div className="empty-card-illustration">
            <div className="empty-card-chip">
              <Icon name="LuCreditCard" />
            </div>
            <span />
            <span />
          </div>

          <span className="card-eyebrow">YOUR DIGITAL WALLET</span>
          <h3>Your virtual card starts here</h3>
          <p>
            You haven't created a virtual card yet. Create one to make
            convenient online payments and manage your card from City Bank.
          </p>

          <button
            type="button"
            className="city-primary-button"
            onClick={() => openConfirmation("create")}
          >
            <Icon name="LuPlus" />
            Get virtual card
          </button>

          <div className="card-requirement-note">
            <Icon name="LuShieldCheck" />
            <span>
              A US account is required. Card creation fee: $3.00.
            </span>
          </div>
        </section>
      ) : (
        <>
          <section className="city-card-main-grid">
            <div className="city-card-preview-area">
              <div
                className={`city-virtual-card ${
                  cardFrozen ? "is-frozen" : ""
                }`}
              >
                <div className="virtual-card-top">
                  <div className="city-card-brand">
                    <span className="city-card-brand-mark">
                      <Icon name="LuLandmark" />
                    </span>
                    <span>CITY BANK</span>
                  </div>

                  <span className="virtual-card-label">
                    {cardFrozen ? "FROZEN" : "VIRTUAL"}
                  </span>
                </div>

                <div className="virtual-card-chip">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="virtual-card-number">
                  {maskCardNumber(carddata?.cardNumber)}
                </div>

                <div className="virtual-card-bottom">
                  <div>
                    <small>CARD HOLDER</small>
                    <strong>
                      {`${userdata?.first_name || ""} ${
                        userdata?.last_name || ""
                      }`.trim() || "CARD HOLDER"}
                    </strong>
                  </div>

                  <div>
                    <small>EXPIRES</small>
                    <strong>{expiry}</strong>
                  </div>

                  <div className="virtual-card-network">
                    {cardBrand.toUpperCase()}
                  </div>
                </div>

                {cardFrozen && (
                  <div className="frozen-card-overlay">
                    <Icon name="LuSnowflake" />
                    CARD FROZEN
                  </div>
                )}
              </div>

              <div className="card-quick-actions">
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                >
                  <span>
                    <Icon name="LuEye" />
                  </span>
                  Details
                </button>

                <button
                  type="button"
                  onClick={() => navigate("top-up/")}
                >
                  <span>
                    <Icon name="LuPlus" />
                  </span>
                  Add money
                </button>

                <button
                  type="button"
                  onClick={handleCardFreeze}
                  disabled={actionLoading}
                >
                  <span>
                    <Icon
                      name={cardFrozen ? "LuSnowflake" : "LuShield"}
                    />
                  </span>
                  {cardFrozen ? "Unfreeze" : "Freeze"}
                </button>
              </div>
            </div>

            <aside className="city-card-management">
              <div className="management-heading">
                <div>
                  <span className="card-eyebrow">CARD CONTROLS</span>
                  <h3>Manage your card</h3>
                </div>
                <Icon name="LuSettings2" />
              </div>

              <div className="card-status-panel">
                <span className={`card-status-indicator ${
                  cardFrozen ? "frozen" : "active"
                }`}>
                  <i />
                  {cardFrozen ? "Frozen" : "Active"}
                </span>

                <p>
                  {cardFrozen
                    ? "Your card is currently frozen. Payments may be unavailable until you unfreeze it."
                    : "Your virtual card is active and ready for eligible payments."}
                </p>
              </div>

              <button
                type="button"
                className="card-management-item"
                onClick={() => setShowDetails(true)}
              >
                <span className="management-item-icon">
                  <Icon name="LuContactRound" />
                </span>
                <span>
                  <strong>Card details</strong>
                  <small>View your card information</small>
                </span>
                <Icon name="LuChevronRight" />
              </button>

              <button
                type="button"
                className="card-management-item"
                onClick={() => navigate("statement/")}
              >
                <span className="management-item-icon">
                  <Icon name="LuFileText" />
                </span>
                <span>
                  <strong>Card statement</strong>
                  <small>Review your card statement</small>
                </span>
                <Icon name="LuChevronRight" />
              </button>

              <button
                type="button"
                className="card-management-item danger"
                onClick={() => openConfirmation("delete")}
              >
                <span className="management-item-icon">
                  <Icon name="LuTrash2" />
                </span>
                <span>
                  <strong>Delete card</strong>
                  <small>Permanently remove this card</small>
                </span>
                <Icon name="LuChevronRight" />
              </button>
            </aside>
          </section>

          <section className="card-security-banner">
            <div className="security-banner-icon">
              <Icon name="LuShieldCheck" />
            </div>
            <div>
              <h3>Keep your card secure</h3>
              <p>
                Never share your card number, CVV or other sensitive
                card information with anyone.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCardFreeze}
              disabled={actionLoading}
            >
              {cardFrozen ? "Unfreeze card" : "Freeze card"}
            </button>
          </section>

          <section className="city-card-transactions">
            <div className="card-transactions-heading">
              <div>
                <span className="card-eyebrow">RECENT ACTIVITY</span>
                <h3>Card transactions</h3>
                <p>Track payments and activity made with your card.</p>
              </div>

              <button
                type="button"
                className="card-view-all"
                onClick={() => navigate("statement/")}
              >
                View statement
                <Icon name="LuArrowUpRight" />
              </button>
            </div>

            <div className="card-transaction-filters">
              {transactionFilters.map((filter) => (
                <button
                  type="button"
                  key={filter.value}
                  className={
                    transactionType === filter.value ? "active" : ""
                  }
                  onClick={() => handleFilter(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {currentTransaction.length > 0 ? (
              <div className="card-transaction-list">
                <div className="card-transaction-list-header">
                  <span>TRANSACTION</span>
                  <span>REFERENCE</span>
                  <span>DATE</span>
                  <span>AMOUNT</span>
                  <span>STATUS</span>
                </div>

                {currentTransaction.map((transaction, index) => {
                  const isCredit = ["credit", "deposit"].includes(
                        transaction?.type?.toLowerCase()
                        );

                  const status =
                    transaction.status?.toLowerCase() || "unknown";

                  return (
                    <div
                      className="card-transaction-row"
                      key={
                        transaction.id ||
                        transaction.reference ||
                        index
                      }
                    >
                      <div className="card-transaction-description">
                        <span className={`card-transaction-icon ${
                          isCredit ? "credit" : "debit"
                        }`}>
                          <Icon
                            name={
                              isCredit
                                ? "LuArrowDownLeft"
                                : "LuArrowUpRight"
                            }
                          />
                        </span>
                        <div>
                          <strong>
                            {getTransactionTitle(transaction)}
                          </strong>
                          <small>
                            {isCredit ? "Card credit" : "Card payment"}
                          </small>
                        </div>
                      </div>

                      <span className="card-transaction-reference">
                        {transaction.destination || "—"}
                      </span>

                      <span className="card-transaction-date">
                        {formatDate(
                          transaction.created_at || transaction.date
                        )}
                      </span>

                      <strong className={`card-transaction-amount ${
                        isCredit ? "credit" : "debit"
                      }`}>
                        {isCredit ? "+" : "-"}
                        {transaction.currency_symbol ||
                          transaction.currency_icon ||
                          ""}
                        {formatAmount(transaction.amount)}
                      </strong>

                      <span className={`card-transaction-status ${status}`}>
                        <i />
                        {status.charAt(0).toUpperCase() +
                          status.slice(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="card-transaction-empty">
                <span>
                  <Icon name="LuReceiptText" />
                </span>
                <h3>No card transactions yet</h3>
                <p>
                  {transactionType === "all"
                    ? "Your card payments and other activity will appear here."
                    : `There are no ${transactionType} card transactions to show.`}
                </p>
              </div>
            )}
          </section>
        </>
      )}

      {showDetails && hasCard && (
        <div
          className="city-card-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowDetails(false);
            }
          }}
        >
          <section className="city-card-details-modal">
            <div className="card-modal-heading">
              <div>
                <span className="card-eyebrow">CARD INFORMATION</span>
                <h3>Card details</h3>
                <p>Your virtual card information.</p>
              </div>

              <button
                type="button"
                onClick={() => setShowDetails(false)}
                aria-label="Close card details"
              >
                <Icon name="LuX" />
              </button>
            </div>

            <div className="card-detail-number">
              <span>Card number</span>
              <strong>{carddata?.cardNumber || "—"}</strong>
            </div>

            <div className="card-detail-grid">
              <div>
                <span>Card holder</span>
                <strong>
                  {`${userdata?.first_name || ""} ${
                    userdata?.last_name || ""
                  }`.trim() || "—"}
                </strong>
              </div>

              <div>
                <span>Expiry date</span>
                <strong>{expiry}</strong>
              </div>

              <div>
                <span>CVV</span>
                <strong>{carddata?.cvv || "—"}</strong>
              </div>

              <div>
                <span>Card network</span>
                <strong>{cardBrand}</strong>
              </div>

              <div>
                <span>Billing address</span>
                <strong>{carddata?.billingAddress || "—"}</strong>
              </div>

              <div>
                <span>Zip code</span>
                <strong>{carddata?.zipcode || "—"}</strong>
              </div>
            </div>

            <div className="card-details-security">
              <Icon name="LuShieldCheck" />
              Keep these details private. Never share your CVV or
              full card number.
            </div>

            <button
              type="button"
              className="city-primary-button"
              onClick={() => setShowDetails(false)}
            >
              Done
            </button>
          </section>

        </div>
      )}

      {showConfirm && confirm && (
        <div
          className="city-card-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeConfirmation();
            }
          }}
        >
          <section className="city-card-confirm-modal">
            <button
              type="button"
              className="confirm-modal-close"
              onClick={closeConfirmation}
              disabled={actionLoading}
              aria-label="Close confirmation"
            >
              <Icon name="LuX" />
            </button>

            <div className={`confirm-modal-icon ${
              confirm.danger ? "danger" : ""
            }`}>
              <Icon name={confirm.icon} />
            </div>

            <h3>{confirm.title}</h3>
            <p>{confirm.description}</p>

            <div className="confirm-modal-actions">
              <button
                type="button"
                className="city-secondary-button"
                onClick={closeConfirmation}
                disabled={actionLoading}
              >
                Cancel
              </button>

              <button
                type="button"
                className={`city-primary-button ${
                  confirm.danger ? "danger-button" : ""
                }`}
                onClick={handleConfirmation}
                disabled={actionLoading}
              >
                {actionLoading ? "Please wait..." : confirm.confirmText}
              </button>
            </div>
          </section>
        </div>
      )}
        </main>
  );
}
