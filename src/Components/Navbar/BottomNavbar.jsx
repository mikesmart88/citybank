import React from "react";
import { Link, useLocation } from "react-router";
import Icon from "../Icons/Icon";
import { routeConfig } from "../../Navigators/routeConfig";

export default function BottomNavBar({ style, className, ...props }) {
  const location = useLocation();

  const normalizePath = (path) => path.replace(/\/$/, "");

  const currentRoute = routeConfig.find(
    (route) =>
      normalizePath(location.pathname) === normalizePath(route.path)
  );

  const activeTitle = currentRoute?.title;

  const navItems = [
    {
      title: "Dashboard",
      path: "/dashboard/",
      icon: "LuLayoutDashboard",
    },
    {
      title: "Accounts",
      path: "/accounts/",
      icon: "LuWallet",
    },
    {
      title: "Cards",
      path: "/card/",
      icon: "BsCreditCard2Front",
    },
    {
      title: "Transactions",
      path: "/transactions/",
      icon: "LuActivity",
    },
    {
      title: "More",
      path: "/more/",
      icon: "LuMenu",
    },
  ];

  return (
    <aside
      style={style}
      className={`bottom-navbar ${className || ""}`}
      {...props}
    >
      <div className="bottom-navbar-inner">
        {navItems.map((item) => {
          const isActive = activeTitle === item.title;

          return (
            <Link
              key={item.title}
              to={item.path}
              className={`bottom-nav-item ${isActive ? "active" : ""}`}
              aria-label={item.title}
              aria-current={isActive ? "page" : undefined}
            >
              <span className="bottom-nav-icon">
                <Icon name={item.icon} />
              </span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}