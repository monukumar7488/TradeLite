import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="container py-5 my-4">
      <div
        className="tl-card p-5 text-center"
        style={{
          background: "linear-gradient(135deg, #f8fbff 0%, #eef5fd 100%)",
        }}
      >
        <span className="tl-section-eyebrow">Get Started in Minutes</span>
        <h2 className="fw-bold mb-3">Open a TradeLite account</h2>
        <p className="text-muted mx-auto mb-4" style={{ maxWidth: "560px" }}>
          Modern platforms and apps, ₹0 equity delivery investments, and flat ₹20
          intraday and F&amp;O trades.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/signup" className="btn tl-btn-primary px-4 py-2 fs-6">
            Sign up now
          </Link>
          <Link to="/pricing" className="btn tl-btn-outline px-4 py-2 fs-6">
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
