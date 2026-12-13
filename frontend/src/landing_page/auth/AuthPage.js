import React, { useEffect } from "react";
import { DASHBOARD_URL } from "../../api";

// Login and signup happen on the dashboard domain so the session cookie is first-party
const AuthPage = ({ registering }) => {
  const targetUrl = `${DASHBOARD_URL}/${registering ? "signup" : "login"}`;

  useEffect(() => {
    window.location.replace(targetUrl);
  }, [targetUrl]);

  return (
    <main className="tl-auth-shell py-5">
      <div className="container">
        <div
          className="tl-auth-card mx-auto p-5 text-center"
          style={{ maxWidth: "480px" }}
        >
          <span className="tl-section-eyebrow">TradeLite Terminal</span>
          <h1 className="h4 fw-bold mb-2">
            {registering
              ? "Redirecting to TradeLite Signup..."
              : "Redirecting to TradeLite Login..."}
          </h1>
          <p className="text-muted small mb-4">
            Authentication happens on the TradeLite Dashboard so your session
            works reliably across all browsers.
          </p>
          <a className="btn tl-btn-primary w-100 py-2" href={targetUrl}>
            Continue to {registering ? "Sign Up" : "Login"}{" "}
            <i className="fa-solid fa-arrow-up-right-from-square ms-2"></i>
          </a>
        </div>
      </div>
    </main>
  );
};

export default AuthPage;
