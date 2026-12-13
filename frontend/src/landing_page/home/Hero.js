import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../../api";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-lg-10">
          <div
            className="tl-card p-4 p-md-5 mb-4 mx-auto"
            style={{
              maxWidth: "820px",
              background: "linear-gradient(135deg, #eff6ff 0%, #ffffff 70%)",
            }}
          >
            <div className="row g-3 text-start align-items-center">
              <div className="col-12 col-md-4">
                <div className="p-3 rounded-3 bg-white border">
                  <div className="text-muted small">Virtual Cash</div>
                  <div className="fs-4 fw-bold" style={{ color: "#1E3A8A" }}>
                    ₹1,00,000.00
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 rounded-3 bg-white border">
                  <div className="text-muted small">RELIANCE (NSE)</div>
                  <div className="fs-4 fw-bold text-success">
                    ₹2,450.00 <span className="fs-6">+0.85%</span>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="p-3 rounded-3 bg-white border">
                  <div className="text-muted small">Live Market Ticks</div>
                  <div className="fs-4 fw-bold text-dark">
                    <i className="fa-solid fa-wave-square me-2 text-primary"></i>
                    2.5s
                  </div>
                </div>
              </div>
            </div>
          </div>

          <span className="tl-section-eyebrow">Simple trading for everyone</span>
          <h1 className="display-4 fw-bold tracking-tight mb-3">
            Learn to trade without risk
          </h1>
          <p
            className="lead text-muted mx-auto mb-4"
            style={{ maxWidth: "620px" }}
          >
            Practice equity buying and selling with simulated live Indian stock
            prices, real-time P&amp;L tracking, and ₹1,00,000 in virtual funds.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a
              href={`${DASHBOARD_URL}/signup`}
              className="btn tl-btn-primary px-4 py-2 fs-5"
            >
              Start with ₹1,00,000
            </a>
            <Link to="/product" className="btn tl-btn-outline px-4 py-2 fs-5">
              Explore features
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
