import { useState, useEffect } from "react";
import Routers from "./Navigators/Routers";
import "./assets/styles/global.scss";
import "./assets/styles/design.scss";
import "./assets/styles/auth.scss";
import "./assets/styles/dashboard.scss";
import { useLocation, useNavigate } from "react-router";
import PageLoader from "./Components/Loaders/Loader";
import { useLoader } from "./contexts/LoaderContext";
import { useAlert } from "./contexts/AlertContext";
import AlertPopup from "./Components/Alerts/CustomAlert";

function App() {
  const location = useLocation();
  const { loading, hideLoader } = useLoader();

  const { alert, clearAlert, showAlert } = useAlert();

  const navigate = useNavigate();
  useEffect(() => {
    hideLoader();
  }, [location.pathname]);

  useEffect(() => {
    const handler = (e) => {
      showAlert({
        type: "info",
        message: e.detail,
      });
      //navigate("/login");
    };
    window.addEventListener("session-expired", handler);
    return () => window.removeEventListener("session-expired", handler);
  }, []);

  return (
    <>
      {loading && <PageLoader />}
      {alert && (
        <AlertPopup
          isOpen={true}
          type={alert?.type}
          message={alert?.message}
          onClose={clearAlert}
        />
      )}
      <Routers />
    </>
  );
}

export default App;
