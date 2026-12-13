import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../api";

function OpenAccount() {
  return (
    <section className="container py-5 my-4">
      <div
        className="tl-card p-5 text-center"
        style={{
          background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)",
        }}
      >
        <span className="tl-section-eyebrow">Get Started in Seconds</span>
        <h2 className="fw-bold mb-3">Open a TradeLite virtual account</h2>
        <p className="text-muted mx-auto mb-4" style={{ maxWidth: "560px" }}>
          Simple trading for everyone — start with ₹1,00,000 in virtual cash
          and practice buying, selling, and tracking your portfolio.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <a
            href={`${DASHBOARD_URL}/signup`}
            className="btn tl-btn-primary px-4 py-2 fs-6"
          >
            Sign up now
          </a>
          <Link to="/pricing" className="btn tl-btn-outline px-4 py-2 fs-6">
            View fee calculator
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
