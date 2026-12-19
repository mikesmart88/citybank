

function AlertPopup({
  isOpen,
  type = "success",
  title = "Successful",
  message = "Your transaction has been completed successfully.",
  onClose,
  buttonText = "Continue",
}) {
  if (!isOpen) return null;

  const icons = {
    success: "✓",
    error: "×",
    warning: "!",
    info: "i",
  };

  return (
    <div className="city-alert-overlay">
      <div className={`city-alert-popup ${type}`}>
        <button
          className="alert-close"
          onClick={onClose}
          aria-label="Close alert"
        >
          ×
        </button>

        <div className="alert-icon">
          <span>{icons[type] || icons.info}</span>
        </div>

        <div className="alert-content">
          <span className="alert-brand">CITY BANK</span>

          <h2>{title}</h2>

          <p>{message}</p>
        </div>

        <button className="alert-action" onClick={onClose}>
          {buttonText}
        </button>

        <div className="alert-bottom-line"></div>
      </div>
    </div>
  );
}

export default AlertPopup;
