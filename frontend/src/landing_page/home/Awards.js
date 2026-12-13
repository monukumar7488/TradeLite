import React from "react";

function Awards() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6 text-center">
          <div
            className="tl-card p-5 mx-auto"
            style={{
              maxWidth: "420px",
              background: "linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)",
            }}
          >
            <i
              className="fa-solid fa-chart-pie mb-3"
              style={{ fontSize: "3.25rem", color: "#1E3A8A" }}
              aria-hidden="true"
            ></i>
            <h4 className="fw-bold mb-2">Simulated Market Lab</h4>
            <p className="text-muted small mb-0">
              14 Indian NSE stocks • 30-tick live charts • Instant paper
              execution
            </p>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <span className="tl-section-eyebrow">Built for Learners</span>
          <h2 className="fw-bold mb-3">Practice core market workflows</h2>
          <p className="text-muted mb-4">
            TradeLite models the essential features of a modern stock trading
            terminal so you can build confidence before entering real markets:
          </p>
          <div className="row g-2">
            <div className="col-6">
              <ul className="list-unstyled d-flex flex-column gap-2 text-secondary">
                <li>
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Live simulated watchlist
                </li>
                <li>
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Buy &amp; Sell market orders
                </li>
                <li>
                  <i className="fa-solid fa-check text-success me-2"></i>
                  30-tick price charts
                </li>
              </ul>
            </div>
            <div className="col-6">
              <ul className="list-unstyled d-flex flex-column gap-2 text-secondary">
                <li>
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Weighted avg. holdings
                </li>
                <li>
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Portfolio P&amp;L analytics
                </li>
                <li>
                  <i className="fa-solid fa-check text-success me-2"></i>
                  Filterable order history
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;
