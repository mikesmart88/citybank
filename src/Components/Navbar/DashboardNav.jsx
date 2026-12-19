import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  LuBell,
  LuChevronDown,
  LuCircleHelp,
  LuCreditCard,
  LuFileText,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuSettings,
  LuShieldCheck,
  LuUserRound,
  LuWallet,
  LuX,
} from "react-icons/lu";

import { BsCreditCard } from "react-icons/bs";

import { AuthContext } from "../../contexts/AuthContext";
import { useData } from "../../hooks/UseData";
import { useAlert } from "../../contexts/AlertContext";
import { useLoader } from "../../contexts/LoaderContext";
import { Url } from "../../../env.config";

export default function DashboardNavbar ({
  className = "",
  style = {},
  ...props
}) {
  const navigate = useNavigate();

  const { userdata, supportData } = useData();
  const { logout } = useContext(AuthContext);
  const { showAlert } = useAlert();
  const { showLoader, hideLoader } = useLoader();

  const [visible, setVisible] = useState(false);

  const firstName = userdata?.first_name || "";
  const lastName = userdata?.last_name || "";

  const fullName =
    `${firstName} ${lastName}`.trim() || "City Bank Customer";

  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "CB";

  const avatar = userdata?.avatarUrl
    ? `${Url}${userdata.avatarUrl}`
    : null;

  const closeMenu = () => setVisible(false);

  const handleLogout = () => {
    closeMenu();
    showLoader();

    try {
      logout();

      showAlert({
        type: "info",
        message: "Successfully signed out.",
      });

      navigate("/login/", { replace: true });
    } finally {
      hideLoader();
    }
  };

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LuLayoutDashboard />,
      path: "/dashboard/",
    },
    {
      title: "My Accounts",
      icon: <LuWallet />,
      path: "/accounts/",
    },
    {
      title: "Payments",
      icon: <LuCreditCard />,
      path: "/payments/",
    },
    {
      title: "Transactions",
      icon: <LuFileText />,
      path: "/transactions/",
    },
    {
      title: "Cards",
      icon: <BsCreditCard />,
      path: "/card/",
    },
  ];

  const accountItems = [
    {
      title: "My Profile",
      icon: <LuUserRound />,
      path: "/profile/",
    },
    {
      title: "Settings",
      icon: <LuSettings />,
      path: "/settings/",
    },
    {
      title: "Security",
      icon: <LuShieldCheck />,
      path: "/security/",
    },
  ];

  return (
    <header
      className={`city-dashboard-navbar ${className}`}
      style={style}
      {...props}
    >
      <nav className="city-navbar-inner">

        {/* BRAND */}
        <Link to="/dashboard/" className="dashboard-brand">
  <span className="brand-name">CITY<span>BANK</span></span>
  <span className="brand-caption">BANKING MADE SIMPLE</span>
</Link>

        {/* RIGHT SIDE */}
        <div className="city-navbar-actions">

          {/* SUPPORT */}
          <a
            href={supportData?.support?.chatLink || undefined}
            target="_blank"
            rel="noreferrer"
            className="city-navbar-icon"
            title="Customer support"
            aria-label="Customer support"
          >
            <LuCircleHelp />
          </a>

          {/* NOTIFICATIONS */}
          <button
            type="button"
            className="city-navbar-icon"
            onClick={() => navigate("/notifications/")}
            title="Notifications"
            aria-label="Notifications"
          >
            <LuBell />
            <span className="city-notification-dot" />
          </button>

          {/* PROFILE */}
          <div className="city-profile-container">

            <button
              type="button"
              className={`city-profile-trigger ${
                visible ? "active" : ""
              }`}
              onClick={() => setVisible((prev) => !prev)}
              aria-expanded={visible}
              aria-label="Toggle profile menu"
            >
              <span className="city-profile-avatar">
                {avatar ? (
                  <img src={avatar} alt={fullName} />
                ) : (
                  initials
                )}
              </span>

              <span className="city-profile-info">
                <strong>{fullName}</strong>
                <small>{userdata?.email || "Personal account"}</small>
              </span>

              <LuChevronDown
                className={`city-profile-chevron ${
                  visible ? "rotated" : ""
                }`}
              />
            </button>

            {visible && (
              <>
                <div
                  className="city-dropdown-backdrop"
                  onClick={closeMenu}
                />

                <aside className="city-profile-dropdown">

                  {/* USER INFORMATION */}
                  <div className="city-dropdown-user">
                    <span className="city-profile-avatar large">
                      {avatar ? (
                        <img src={avatar} alt={fullName} />
                      ) : (
                        initials
                      )}
                    </span>

                    <div>
                      <strong>{fullName}</strong>
                      <small>{userdata?.email}</small>
                    </div>
                  </div>

                  {/* BANKING LINKS */}
                  <div className="city-dropdown-section">
                    <span className="city-dropdown-label">
                      BANKING
                    </span>

                    {menuItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                        className="city-dropdown-link"
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </div>

                  {/* ACCOUNT LINKS */}
                  <div className="city-dropdown-section">
                    <span className="city-dropdown-label">
                      ACCOUNT
                    </span>

                    {accountItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeMenu}
                        className="city-dropdown-link"
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </div>

                  {/* LOGOUT */}
                  <div className="city-dropdown-footer">
                    <button
                      type="button"
                      onClick={handleLogout}
                    >
                      <LuLogOut />
                      <span>Sign out</span>
                    </button>
                  </div>

                </aside>
              </>
            )}

          </div>
        </div>
      </nav>
    </header>
  );
};