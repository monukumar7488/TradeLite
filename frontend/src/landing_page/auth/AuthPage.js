import React, { useState } from "react";
import { Link } from "react-router-dom";
import api, { DASHBOARD_URL } from "../../api";

const AuthPage = ({ registering }) => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const endpoint = registering ? "signup" : "login";
      const payload = registering
        ? form
        : { email: form.email, password: form.password };
      await api.post(`/auth/${endpoint}`, payload);
      setSuccess(true);
    } catch (requestError) {
      const message =
        requestError.response &&
        requestError.response.data &&
        requestError.response.data.message;
      setError(message || "Unable to authenticate. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <main className="tl-auth-shell py-5">
        <div className="container">
          <div
            className="tl-auth-card mx-auto p-5 text-center"
            style={{ maxWidth: "480px" }}
          >
            <div
              className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success"
              style={{ width: "64px", height: "64px", fontSize: "1.5rem" }}
            >
              <i className="fa-solid fa-check"></i>
            </div>
            <h1 className="h3 fw-bold mb-2">
              {registering ? "Account created" : "Welcome back"}
            </h1>
            <p className="text-muted mb-4">
              Your TradeLite session is ready. Open the trading dashboard to
              manage your watchlist, orders, and virtual funds.
            </p>
            <a className="btn tl-btn-primary w-100 py-2" href={DASHBOARD_URL}>
              Open TradeLite Dashboard{" "}
              <i className="fa-solid fa-arrow-up-right-from-square ms-2"></i>
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="tl-auth-shell py-5">
      <div className="container">
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-12 col-lg-5 d-none d-lg-block">
            <span className="tl-section-eyebrow">TradeLite Terminal</span>
            <h1 className="fw-bold display-6 mb-3">
              {registering
                ? "Open a free virtual trading account"
                : "Sign in to your TradeLite terminal"}
            </h1>
            <p className="text-muted mb-4">
              Practice trading with ₹1,00,000 in virtual capital, simulated live
              NSE ticks, and instant portfolio analytics.
            </p>
            <div className="tl-card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold" style={{ color: "#1E3A8A" }}>
                  Starting Virtual Balance
                </span>
                <span className="badge bg-success-subtle text-success">
                  SIMULATED
                </span>
              </div>
              <div className="fs-3 fw-bold text-dark mb-1">₹1,00,000.00</div>
              <div className="text-muted small">
                Zero real money • Instant paper orders • Live P&amp;L
              </div>
            </div>
          </div>

          <div className="col-12 col-md-8 col-lg-5">
            <div className="tl-auth-card p-4 p-sm-5">
              <div className="mb-4">
                <h2 className="h4 fw-bold mb-1">
                  {registering ? "Create your account" : "Sign in"}
                </h2>
                <p className="text-muted small mb-0">
                  {registering
                    ? "Simple trading for everyone — practice risk-free."
                    : "Enter your credentials to access TradeLite."}
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {registering && (
                  <div className="mb-3">
                    <label className="form-label fw-medium" htmlFor="username">
                      Username
                    </label>
                    <input
                      className="form-control py-2"
                      id="username"
                      type="text"
                      placeholder="e.g. rahul_trader"
                      autoComplete="username"
                      minLength="2"
                      maxLength="40"
                      required
                      value={form.username}
                      onChange={(event) =>
                        setForm({ ...form, username: event.target.value })
                      }
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label fw-medium" htmlFor="email">
                    Email address
                  </label>
                  <input
                    className="form-control py-2"
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm({ ...form, email: event.target.value })
                    }
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium" htmlFor="password">
                    Password
                  </label>
                  <div className="input-group">
                    <input
                      className="form-control py-2"
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimum 8 characters"
                      autoComplete={
                        registering ? "new-password" : "current-password"
                      }
                      minLength="8"
                      maxLength="72"
                      required
                      value={form.password}
                      onChange={(event) =>
                        setForm({ ...form, password: event.target.value })
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      <i
                        className={`fa-regular ${
                          showPassword ? "fa-eye-slash" : "fa-eye"
                        }`}
                      ></i>
                    </button>
                  </div>
                  {registering && (
                    <small className="form-text text-muted">
                      Use 8 to 72 characters.
                    </small>
                  )}
                </div>

                {error && (
                  <div className="alert alert-danger py-2 small" role="alert">
                    {error}
                  </div>
                )}

                <button
                  className="btn tl-btn-primary w-100 py-2 mt-2"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Please wait..."
                    : registering
                    ? "Create account"
                    : "Sign in"}
                </button>
              </form>

              <p className="text-center text-muted small mt-4 mb-0">
                {registering
                  ? "Already have an account? "
                  : "New to TradeLite? "}
                <Link
                  className="fw-semibold text-decoration-none"
                  to={registering ? "/login" : "/signup"}
                >
                  {registering ? "Sign in" : "Create an account"}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AuthPage;
