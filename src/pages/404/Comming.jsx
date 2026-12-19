import { useNavigate } from "react-router";

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <main className="city-coming-page">
      <div className="city-coming-background">
        <div className="city-coming-glow city-glow-one"></div>
        <div className="city-coming-glow city-glow-two"></div>
        <div className="city-coming-grid"></div>
      </div>

      <div className="city-coming-content">
        <div className="city-coming-logo">
          <span className="city-logo-arc"></span>
          <span className="city-logo-text">CITY</span>
          <small>BANK</small>
        </div>

        <div className="city-coming-badge">
          <span className="city-coming-dot"></span>
          Something new is on the way
        </div>

        <h1>
          Great things
          <br />
          are <span>coming soon.</span>
        </h1>

        <p className="city-coming-description">
          We're working behind the scenes to bring you something better.
          A new City Bank experience is coming your way.
        </p>

        <div className="city-coming-divider"></div>

        <button
          type="button"
          className="city-coming-button"
          onClick={() => navigate("/dashboard/")}
        >
          <span>Return to dashboard</span>
          <i className="ri-arrow-right-line"></i>
        </button>

        <div className="city-coming-footer">
          <span>© {new Date().getFullYear()} CITY BANK</span>
          <span>Banking made better.</span>
        </div>
      </div>
    </main>
  );
}