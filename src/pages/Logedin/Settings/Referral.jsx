
import { useState } from "react";
import { useData } from "../../../hooks/UseData";
import { useAlert } from "../../../contexts/AlertContext";
import BackButton from "../../../Components/Buttons/BackButton";

export default function Referral() {
  const { userdata } = useData();
  const { showAlert } = useAlert();

  const [copied, setCopied] = useState(false);

  const referralCode = userdata?.refCode?.toUpperCase() || "";

  const copyReferralCode = async () => {
    if (!referralCode) {
      showAlert({
        type: "failed",
        message: "Your referral code is not available yet.",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);

      showAlert({
        type: "success",
        message: "Referral code copied successfully.",
      });

      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      showAlert({
        type: "failed",
        message: "Unable to copy referral code. Please try again.",
      });
    }
  };

  const shareReferral = async () => {
    if (!referralCode) return;

    const shareText = `Join me at City Bank and enjoy convenient banking. Use my referral code: ${referralCode}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join City Bank",
          text: shareText,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          showAlert({
            type: "failed",
            message: "Unable to share your referral invitation.",
          });
        }
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(shareText);
      showAlert({
        type: "success",
        message: "Referral invitation copied.",
      });
    } catch (error) {
      showAlert({
        type: "failed",
        message: "Unable to copy your referral invitation.",
      });
    }
  };

  return (
    <main className="city-dashboard-main city-referral-page">
      <div className="city-referral-header">
        <BackButton />

        <div>
          <span className="city-referral-eyebrow">
            CITY BANK REWARDS
          </span>
          <h2>Referral Program</h2>
          <p>
            Invite friends to City Bank and enjoy rewards when they join
            through your referral.
          </p>
        </div>
      </div>

      <section className="city-referral-hero">
        <div className="city-referral-hero-content">
          <span className="city-referral-tag">
            <i className="ri-gift-line" />
            INVITE. SHARE. EARN.
          </span>

          <h2>
            Good banking is
            <br />
            better <span>together.</span>
          </h2>

          <p>
            Share your referral code with friends and family. When they
            register and meet the referral requirements, you can earn a
            referral reward.
          </p>

          <div className="city-referral-reward">
            <div className="city-referral-reward-icon">
              <i className="ri-coins-line" />
            </div>

            <div>
              <span>Referral reward</span>
              <strong>$5.00</strong>
            </div>
          </div>
        </div>

        <div className="city-referral-illustration">
          <div className="city-referral-orbit orbit-one" />
          <div className="city-referral-orbit orbit-two" />

          <div className="city-referral-illustration-card">
            <div className="city-referral-illustration-logo">
              <i className="ri-bank-line" />
              <span>CITY BANK</span>
            </div>

            <div className="city-referral-people">
              <div className="person person-one">
                <i className="ri-user-fill" />
              </div>
              <div className="person person-two">
                <i className="ri-user-fill" />
              </div>
              <div className="person person-three">
                <i className="ri-user-fill" />
              </div>
            </div>

            <div className="city-referral-connection">
              <i className="ri-links-line" />
              <span>Growing together</span>
            </div>
          </div>

          <div className="city-referral-floating-icon gift">
            <i className="ri-gift-2-line" />
          </div>

          <div className="city-referral-floating-icon coin">
            <i className="ri-coins-line" />
          </div>
        </div>
      </section>

      <section className="city-referral-code-section">
        <div className="city-referral-section-heading">
          <div>
            <span>YOUR PERSONAL INVITATION</span>
            <h3>Your referral code</h3>
            <p>
              Share this unique code with anyone you want to invite.
            </p>
          </div>

          <div className="city-referral-code-icon">
            <i className="ri-qr-code-line" />
          </div>
        </div>

        <div className="city-referral-code-box">
          <div className="city-referral-code-value">
            <span>YOUR CODE</span>
            <strong>{referralCode || "Unavailable"}</strong>
          </div>

          <button
            type="button"
            className="city-referral-copy-button"
            onClick={copyReferralCode}
            disabled={!referralCode}
          >
            <i className={copied ? "ri-check-line" : "ri-file-copy-line"} />
            {copied ? "Copied" : "Copy code"}
          </button>
        </div>

        <button
          type="button"
          className="city-referral-share-button"
          onClick={shareReferral}
          disabled={!referralCode}
        >
          <i className="ri-share-forward-line" />
          Share referral invitation
        </button>
      </section>

      <section className="city-referral-steps-section">
        <div className="city-referral-section-heading">
          <div>
            <span>HOW IT WORKS</span>
            <h3>Three simple steps</h3>
            <p>Getting started with referrals is easy.</p>
          </div>
        </div>

        <div className="city-referral-steps">
          <div className="city-referral-step">
            <div className="city-referral-step-icon">
              <i className="ri-share-line" />
            </div>
            <span>STEP 01</span>
            <h4>Share your code</h4>
            <p>
              Send your personal referral code to friends and family.
            </p>
          </div>

          <div className="city-referral-step-connector">
            <i className="ri-arrow-right-line" />
          </div>

          <div className="city-referral-step">
            <div className="city-referral-step-icon">
              <i className="ri-user-add-line" />
            </div>
            <span>STEP 02</span>
            <h4>They join City Bank</h4>
            <p>
              Your friend registers using your referral code.
            </p>
          </div>

          <div className="city-referral-step-connector">
            <i className="ri-arrow-right-line" />
          </div>

          <div className="city-referral-step">
            <div className="city-referral-step-icon">
              <i className="ri-wallet-3-line" />
            </div>
            <span>STEP 03</span>
            <h4>Earn your reward</h4>
            <p>
              Receive your $5 reward when the referral requirements are met.
            </p>
          </div>
        </div>
      </section>

      <section className="city-referral-terms">
        <i className="ri-information-line" />

        <div>
          <strong>Referral reward conditions</strong>
          <p>
            Your referred friend must register using your referral code and
            receive more than $500 before their foreign account becomes
            eligible for the referral reward. Rewards are subject to City
            Bank's referral program terms.
          </p>
        </div>
      </section>
    </main>
  );
}
