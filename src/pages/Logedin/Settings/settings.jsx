
import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { useData } from "../../../hooks/UseData";
import Icon from "../../../Components/Icons/Icon";
import { useAlert } from "../../../contexts/AlertContext";
import { useLoader } from "../../../contexts/LoaderContext";
import { AuthContext } from "../../../contexts/AuthContext";

export default function Settings() {
  const { userdata } = useData();
  const { logout } = useContext(AuthContext);
  const { showAlert } = useAlert();
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const isVerified = userdata?.isVerifiedCompleted == 5;

  const settings = [
    {
      id: "account",
      title: "Account preferences",
      subtitle: "Your account controls and preferences",
      items: [
        {
          title: "Account verification",
          description: "Manage your identity verification and account status.",
          icon: "MdVerified",
          path: "/account/verification/kyc/",
          status: isVerified ? "Verified" : "Verification required",
          statusType: isVerified ? "success" : "warning",
        },
        {
          title: "Notifications",
          description: "Control how you receive important account updates.",
          icon: "LuBell",
          path: "/notifications/",
        },
      ],
    },
    {
      id: "finance",
      title: "Financial controls",
      subtitle: "Manage how money moves through your account",
      items: [
        {
          title: "Transaction limits",
          description: "Review your transfer and transaction limits.",
          icon: "IoPieChart",
          path: "/account/limits/",
        },
      ],
    },
    {
      id: "security",
      title: "Security and access",
      subtitle: "Protect your money and personal information",
      items: [
        {
          title: "Password",
          description: "Change your account login password.",
          icon: "MdKey",
          path: "/settings/password/change/",
        },
        {
          title: "Two-factor authentication",
          description: "Add an extra layer of protection to your account.",
          icon: "LuShieldCheck",
          path: "/settings/2fa/",
        },
        {
          title: "Transaction PIN",
          description: "Change the PIN used to authorize transactions.",
          icon: "MdLock",
          path: "/settings/pin/change/",
        },
      ],
    },
    {
      id: "support",
      title: "Help and support",
      subtitle: "Additional services and assistance",
      items: [
        {
          title: "Referrals",
          description: "Invite people and explore referral opportunities.",
          icon: "LuUsers",
          path: "/referrals/",
        },
        {
          title: "Contact support",
          description: "Get help with your City Bank account.",
          icon: "LuMessageCircleMore",
          path: "mailto:support@citymobilebank.com",
          external: true,
        },
      ],
    },
  ];

  const handleLogout = async () => {
    showLoader();

    try {
      await logout();
      hideLoader();
      navigate("/login/");
    } catch (error) {
      hideLoader();
      showAlert({
        type: "error",
        message: "Unable to sign out. Please try again.",
      });
    }
  };

  return (
    <main className="dashboard-main-content city-settings-page">
      <div className="settings-page-header">
        <div>
          <span className="settings-eyebrow">CITY BANK / PREFERENCES</span>
          <h1>Settings</h1>
          <p>
            Everything you need to manage your banking experience,
            security and account preferences.
          </p>
        </div>

        <div className="settings-header-decoration">
          <Icon name="LuSlidersHorizontal" />
        </div>
      </div>

      <div className="settings-overview">
        <div className="settings-overview-icon">
          <Icon name="LuShieldCheck" />
        </div>

        <div className="settings-overview-text">
          <strong>Your account security matters</strong>
          <p>
            Keep your account information and security preferences
            up to date.
          </p>
        </div>

        <div className={`settings-overview-status ${isVerified ? "verified" : "unverified"}`}>
          <span />
          {isVerified ? "Account verified" : "Verification pending"}
        </div>
      </div>

      <div className="settings-sections">
        {settings.map((group, index) => (
          <section
            className={`settings-section settings-section-${group.id}`}
            key={group.id}
          >
            <div className="settings-section-heading">
              <div className="settings-section-number">
                0{index + 1}
              </div>

              <div>
                <h2>{group.title}</h2>
                <p>{group.subtitle}</p>
              </div>
            </div>

            <div className="settings-card-grid">
              {group.items.map((item) => {
                const CardContent = (
                  <>
                    <div className="settings-card-top">
                      <div className="settings-card-icon">
                        <Icon name={item.icon} />
                      </div>

                      <div className="settings-card-arrow">
                        <Icon name="LuArrowUpRight" />
                      </div>
                    </div>

                    <div className="settings-card-content">
                      <div className="settings-card-title">
                        <h3>{item.title}</h3>

                        {item.status && (
                          <span className={`settings-item-status ${item.statusType}`}>
                            {item.status}
                          </span>
                        )}
                      </div>

                      <p>{item.description}</p>
                    </div>
                  </>
                );

                return item.external ? (
                  <a
                    href={item.path}
                    className="settings-card"
                    key={item.title}
                  >
                    {CardContent}
                  </a>
                ) : (
                  <Link
                    to={item.path}
                    className="settings-card"
                    key={item.title}
                  >
                    {CardContent}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="settings-bottom">
        <div>
          <span className="settings-bottom-icon">
            <Icon name="LuLogOut" />
          </span>

          <div>
            <strong>Leaving City Bank?</strong>
            <p>Sign out securely from your current session.</p>
          </div>
        </div>

        <button type="button" onClick={handleLogout}>
          Sign out
          <Icon name="LuArrowRight" />
        </button>
      </div>

      <footer className="settings-page-footer">
        <span>CITY BANK</span>
        <p>Banking made simple. Security made stronger.</p>
      </footer>
    </main>
  );
}
