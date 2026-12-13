import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api, { FRONTEND_URL } from "../api";
import Home from "./Home";
import TradeLiteLogo from "./TradeLiteLogo";

const AuthGate = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [isRegistering, setIsRegistering] = useState(
    location.pathname === "/signup"
  );
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api
      .get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          setUser(null);
          return;
        }
        setSessionError(
          "Could not connect to TradeLite. Check that the backend server is running."
        );
      })
      .finally(() => setCheckingSession(false));
  }, []);

  // Sync login/signup tab when user opens /login or /signup directly
  useEffect(() => {
    if (location.pathname === "/signup") {
      setIsRegistering(true);
    } else if (location.pathname === "/login") {
      setIsRegistering(false);
    }
  }, [location.pathname]);

  // Redirect unauthenticated users on protected routes to /login
  useEffect(() => {
    const isAuthRoute =
      location.pathname === "/login" || location.pathname === "/signup";
    if (!checkingSession && !sessionError && !user && !isAuthRoute) {
      navigate("/login", { replace: true });
    }
  }, [checkingSession, sessionError, user, location.pathname, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      const endpoint = isRegistering ? "signup" : "login";
      const { data } = await api.post(`/auth/${endpoint}`, form);
      setUser(data.user);
      if (location.pathname === "/login" || location.pathname === "/signup") {
        navigate("/", { replace: true });
      }
    } catch (error) {
      const message =
        error.response && error.response.data && error.response.data.message;
      setFormError(message || "Unable to authenticate. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout", {});
      setUser(null);
      setForm({ username: "", email: "", password: "" });
      navigate("/login", { replace: true });
    } catch (error) {
      setSessionError("Could not sign out. Please try again.");
    }
  };

  if (checkingSession) {
    return (
      <main className="auth-page">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="auth-brand" style={{ justifyContent: "center" }}>
            <TradeLiteLogo size={28} />
          </div>
          <p style={{ color: "#7c8798", fontSize: "0.9rem" }}>
            Restoring your trading session...
          </p>
        </div>
      </main>
    );
  }

  if (sessionError) {
    return (
      <main className="auth-page">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div className="auth-brand" style={{ justifyContent: "center" }}>
            <TradeLiteLogo size={28} />
          </div>
          <p className="auth-error" role="alert">
            {sessionError}
          </p>
          <button
            className="btn btn-blue"
            type="button"
            onClick={() => window.location.reload()}
          >
            Retry connection
          </button>
        </div>
      </main>
    );
  }

  if (user) {
    return <Home user={user} onLogout={handleLogout} />;
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-brand">
          <TradeLiteLogo size={28} />
        </div>
        <div>
          <h2>{isRegistering ? "Create your account" : "Login to TradeLite"}</h2>
          <p style={{ color: "#7c8798", fontSize: "0.84rem", marginTop: "4px" }}>
            {isRegistering
              ? "Open your virtual trading account with ₹1,00,000."
              : "Enter your credentials to access your portfolio."}
          </p>
        </div>
        {isRegistering && (
          <label>
            Username
            <input
              autoComplete="username"
              placeholder="e.g. rahul_trader"
              minLength="2"
              maxLength="40"
              required
              value={form.username}
              onChange={(event) =>
                setForm({ ...form, username: event.target.value })
              }
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            placeholder="Minimum 8 characters"
            autoComplete={isRegistering ? "new-password" : "current-password"}
            minLength="8"
            maxLength="72"
            required
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />
        </label>
        {formError && (
          <p className="auth-error" role="alert">
            {formError}
          </p>
        )}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Please wait..."
            : isRegistering
            ? "Create account"
            : "Sign in"}
        </button>
        <p style={{ fontSize: "0.84rem", color: "#64748b", textAlign: "center" }}>
          {isRegistering ? "Already have an account?" : "New to TradeLite?"}{" "}
          <button
            className="auth-link"
            type="button"
            onClick={() => {
              const nextIsRegistering = !isRegistering;
              setIsRegistering(nextIsRegistering);
              setFormError("");
              navigate(nextIsRegistering ? "/signup" : "/login", {
                replace: true,
              });
            }}
          >
            {isRegistering ? "Sign in" : "Create an account"}
          </button>
        </p>
        <p style={{ fontSize: "0.8rem", textAlign: "center", marginTop: "-4px" }}>
          <a href={FRONTEND_URL} className="auth-link">
            &larr; Back to TradeLite Home
          </a>
        </p>
      </form>
    </main>
  );
};

export default AuthGate;
