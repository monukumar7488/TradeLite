import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

const AuthPage = ({ registering }) => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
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
      await axios.post(`${API_URL}/auth/${endpoint}`, payload, {
        withCredentials: true,
      });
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
      <main className="container py-5">
        <div className="mx-auto text-center" style={{ maxWidth: "520px" }}>
          <h1>{registering ? "Account created" : "Signed in"}</h1>
          <p className="my-4">
            Your account is ready. Continue to the TradeLite dashboard.
          </p>
          <a className="btn btn-primary" href={DASHBOARD_URL}>
            Open dashboard
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="card mx-auto p-4" style={{ maxWidth: "480px" }}>
        <h1 className="h3 mb-4">{registering ? "Create your account" : "Sign in"}</h1>
        <form onSubmit={handleSubmit}>
          {registering && (
            <div className="mb-3">
              <label className="form-label" htmlFor="username">Username</label>
              <input
                className="form-control"
                id="username"
                type="text"
                autoComplete="username"
                minLength="2"
                maxLength="40"
                required
                value={form.username}
                onChange={(event) => setForm({ ...form, username: event.target.value })}
              />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              className="form-control"
              id="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              className="form-control"
              id="password"
              type="password"
              autoComplete={registering ? "new-password" : "current-password"}
              minLength="8"
              maxLength="72"
              required
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
            {registering && (
              <small className="form-text text-muted">Use 8 to 72 characters.</small>
            )}
          </div>
          {error && <p className="alert alert-danger" role="alert">{error}</p>}
          <button className="btn btn-primary w-100" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Please wait..." : registering ? "Create account" : "Sign in"}
          </button>
        </form>
        <p className="mt-3 mb-0">
          {registering ? "Already have an account? " : "New to TradeLite? "}
          <Link to={registering ? "/login" : "/signup"}>
            {registering ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </div>
    </main>
  );
};

export default AuthPage;
