import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../../api";

const pillars = [
  {
    title: "Risk-free virtual capital",
    desc: "Start with ₹1,00,000 in virtual cash so you can test strategies and learn order sizing safely.",
  },
  {
    title: "Clean, focused terminal",
    desc: "No clutter or distracting popups—just your watchlist, live charts, holdings, funds, and order book.",
  },
  {
    title: "Server-verified order execution",
    desc: "Buy and sell orders validate funds and share quantities on the server using live simulated prices.",
  },
  {
    title: "Real-time portfolio P&L",
    desc: "Track allocation, unrealized profit or loss, and day changes automatically as prices move.",
  },
];

function Stats() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6">
          <span className="tl-section-eyebrow">Why TradeLite</span>
          <h2 className="fw-bold mb-4">Simple trading for everyone</h2>
          <div className="d-flex flex-column gap-4">
            {pillars.map((item) => (
              <div key={item.title}>
                <h5 className="fw-semibold mb-1">{item.title}</h5>
                <p className="text-muted mb-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <div className="tl-card p-4 p-md-5 mb-4 text-start">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="fw-bold" style={{ color: "#1E3A8A" }}>
                TradeLite Terminal
              </span>
              <span className="badge bg-success-subtle text-success">
                LIVE SIMULATOR
              </span>
            </div>
            <div className="d-flex justify-content-between py-2 border-bottom small">
              <span className="fw-semibold">TCS</span>
              <span className="text-success fw-semibold">₹3,890.00 (+0.65%)</span>
            </div>
            <div className="d-flex justify-content-between py-2 border-bottom small">
              <span className="fw-semibold">INFY</span>
              <span className="text-danger fw-semibold">₹1,548.20 (-0.75%)</span>
            </div>
            <div className="d-flex justify-content-between py-2 small">
              <span className="fw-semibold">HDFCBANK</span>
              <span className="text-success fw-semibold">₹1,648.40 (+0.51%)</span>
            </div>
          </div>
          <div className="d-flex justify-content-center gap-4 flex-wrap">
            <Link to="/product" className="tl-link-arrow">
              Explore TradeLite tools{" "}
              <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <a href={`${DASHBOARD_URL}/login`} className="tl-link-arrow">
              Open TradeLite terminal{" "}
              <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
