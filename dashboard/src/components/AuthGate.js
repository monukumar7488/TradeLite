import React, { useEffect, useState } from "react";
import axios from "axios";
import Home from "./Home";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";

const AuthGate = () => {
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
        setSessionError("Could not connect to TradeLite. Check that the backend is running.");
      })
      .finally(() => setCheckingSession(false));
  }, []);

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
    } catch (error) {
      setSessionError("Could not sign out. Please try again.");
    }
  };

  if (checkingSession) {
    return <main className="auth-page">Checking your session...</main>;
  }

  if (sessionError) {
    return (
      <main className="auth-page">
        <p role="alert">{sessionError}</p>
        <button type="button" onClick={() => window.location.reload()}>
          Retry
        </button>
      </main>
    );
  }

  if (user) {
    return <Home user={user} onLogout={handleLogout} />;
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>TradeLite</h1>
        <h2>{isRegistering ? "Create your account" : "Sign in"}</h2>
        {isRegistering && (
          <label>
            Username
            <input
              autoComplete="username"
              minLength="2"
              maxLength="40"
              required
              value={form.username}
              onChange={(event) => setForm({ ...form, username: event.target.value })}
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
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
            autoComplete={isRegistering ? "new-password" : "current-password"}
            minLength="8"
            maxLength="72"
            required
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
        </label>
        {formError && <p className="auth-error" role="alert">{formError}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : isRegistering ? "Create account" : "Sign in"}
        </button>
        <p>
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
