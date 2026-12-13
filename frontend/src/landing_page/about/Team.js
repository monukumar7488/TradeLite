import React from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../../api";

function Team() {
  return (
    <section className="container py-5 border-top">
      <div className="text-center mb-5">
        <span className="tl-section-eyebrow">Why TradeLite</span>
        <h2 className="fw-bold">About TradeLite</h2>
      </div>

      <div
        className="row align-items-center g-5 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.05rem" }}
      >
        <div className="col-12 col-md-5 text-center">
          <div
            className="tl-card p-5 mx-auto d-flex flex-column align-items-center justify-content-center"
            style={{
              maxWidth: "300px",
              background: "linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)",
            }}
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-4 mb-3"
              style={{
                width: "76px",
                height: "76px",
                backgroundColor: "#1E3A8A",
                color: "#ffffff",
                fontSize: "2rem",
              }}
            >
              <i className="fa-solid fa-chart-line" aria-hidden="true"></i>
            </div>
            <h4 className="fw-bold text-dark mb-1">Risk-Free Practice</h4>
            <p className="text-muted small mb-0">
              ₹1,00,000 virtual starting balance
            </p>
          </div>
        </div>
        <div className="col-12 col-md-7">
          <p>
            TradeLite provides a simple, risk-free place to learn stock trading
            using simulated live market prices and virtual funds instead of real
            money.
          </p>
          <p>
            Beginners can practice placing buy and sell orders, track weighted
            average holding prices, monitor live profit and loss, and review
            their complete order history in one clean terminal.
          </p>
          <p className="mb-0">
            Explore the{" "}
            <Link to="/product" className="text-decoration-none fw-semibold">
              Platform Features
            </Link>{" "}
            or{" "}
            <a
              href={`${DASHBOARD_URL}/signup`}
              className="text-decoration-none fw-semibold"
            >
              Create a Free Account
            </a>{" "}
            to try the simulator.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Team;
