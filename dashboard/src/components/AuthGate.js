import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Home from "./Home";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const AuthGate = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/auth/me`, { withCredentials: true })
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

  // Redirect unauthenticated users on protected routes to /login
  useEffect(() => {
    if (!checkingSession && !sessionError && !user && location.pathname !== "/login") {
      navigate("/login", { replace: true });
    }
  }, [checkingSession, sessionError, user, location.pathname, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      const endpoint = isRegistering ? "signup" : "login";
      const { data } = await axios.post(`${API_URL}/auth/${endpoint}`, form, {
        withCredentials: true,
      });
      setUser(data.user);
      if (location.pathname === "/login") {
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
      await axios.post(`${API_URL}/auth/logout`, {}, { withCredentials: true });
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
            <img src="logo.png" alt="TradeLite" />
            <h1>TradeLite</h1>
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
            <img src="logo.png" alt="TradeLite" />
            <h1>TradeLite</h1>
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
          <img src="logo.png" alt="TradeLite" />
          <h1>TradeLite</h1>
        </div>
        <div>
          <h2>{isRegistering ? "Create your account" : "Login to Kite"}</h2>
          <p style={{ color: "#7c8798", fontSize: "0.84rem", marginTop: "4px" }}>
            {isRegistering
              ? "Open your trading terminal account in seconds."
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
              setIsRegistering(!isRegistering);
              setFormError("");
            }}
          >
            {isRegistering ? "Sign in" : "Create an account"}
          </button>
        </p>
      </form>
    </main>
  );
};

export default AuthGate;
