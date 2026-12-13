import React from "react";
import { DASHBOARD_URL } from "../../api";

const modules = [
  {
    icon: "fa-solid fa-wave-square",
    name: "Live Price Simulator",
    desc: "Simulated ticks every 2.5 seconds across 14 Indian NSE stocks with 30-tick history.",
  },
  {
    icon: "fa-solid fa-bolt",
    name: "Instant Order Engine",
    desc: "Server-verified BUY and SELL execution that updates holdings and virtual cash atomically.",
  },
  {
    icon: "fa-solid fa-chart-column",
    name: "Allocation & P&L Charts",
    desc: "Visual doughnut and bar charts powered by Chart.js to monitor portfolio performance.",
  },
  {
    icon: "fa-solid fa-filter",
    name: "MUI Order Book",
    desc: "Search, filter by BUY/SELL or date range, and sort your complete order history.",
  },
  {
    icon: "fa-solid fa-calculator",
    name: "Brokerage Estimator",
    desc: "Estimate simulated brokerage, STT, GST, and net P&L before placing trades.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    name: "Session Security",
    desc: "HttpOnly JWT cookies, bcrypt password hashing, security headers, and rate limiting.",
  },
];

function Universe() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <span className="tl-section-eyebrow">Built-In Suite</span>
        <h2 className="fw-bold mb-2">The TradeLite Ecosystem</h2>
        <p className="text-muted">
          Everything you need to practice stock trading and portfolio tracking
          in one place
        </p>
      </div>

      <div className="row g-4 mb-5">
        {modules.map((mod) => (
          <div className="col-12 col-sm-6 col-lg-4" key={mod.name}>
            <div className="tl-card tl-card-hover p-4 h-100 text-center d-flex flex-column align-items-center justify-content-center">
              <div
                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                style={{
                  width: "48px",
                  height: "48px",
                  backgroundColor: "#eff6ff",
                  color: "#1E3A8A",
                  fontSize: "1.25rem",
                }}
              >
                <i className={mod.icon} aria-hidden="true"></i>
              </div>
              <h5 className="fw-bold mb-2">{mod.name}</h5>
              <p className="text-muted small mb-0">{mod.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <a
          href={`${DASHBOARD_URL}/signup`}
          className="btn tl-btn-primary px-4 py-2 fs-5"
        >
          Sign up now
        </a>
      </div>
    </section>
  );
}

export default Universe;
