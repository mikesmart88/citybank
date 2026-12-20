import { Link } from "react-router";

export default function Footer(){

    const footerLinks = {
  company: [
    "About Us",
    "Our Services",
    "Careers",
    "Contact Us",
  ],
  banking: [
    "Personal Banking",
    "Business Banking",
    "Multi-Currency",
    "Cards & Payments",
  ],
  support: [
    "Help Center",
    "FAQs",
    "Privacy Policy",
    "Terms & Conditions",
  ],
};

  return (
    <footer className="city-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h2 className="footer-logo">
            CITY<span>BANK</span>
          </h2>

          <p>
            Banking without boundaries. Experience a smarter,
            simpler and more connected way to manage your money.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="X">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          {footerLinks.company.map((link) => (
            <a href="#" key={link}>{link}</a>
          ))}
        </div>

        <div className="footer-column">
          <h4>Banking</h4>
          {footerLinks.banking.map((link) => (
            <a href="#" key={link}>{link}</a>
          ))}
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          {footerLinks.support.map((link) => (
            <a href="#" key={link}>{link}</a>
          ))}
          <Link to="mailto:support@citymobilebank.com">support@citymobilebank.com</Link>
        </div>

      </div>

      <div className="footer-newsletter">
        <div>
          <h3>Banking better starts here.</h3>
          <p>Stay informed with updates from City Bank.</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">Subscribe ↗</button>
        </form>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} City Bank. All rights reserved.</p>

        <div>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Security</span>
        </div>

        <p className="footer-location">
          Banking beyond boundaries.
        </p>
      </div>
    </footer>
  );
};
