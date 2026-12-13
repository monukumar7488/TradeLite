import React from "react";
import { Link } from "react-router-dom";
import TradeLiteLogo from "../components/TradeLiteLogo";
import { DASHBOARD_URL } from "../api";

function Footer() {
  return (
    <footer className="tl-footer pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-12 col-md-4 col-lg-3">
            <Link to="/" className="d-inline-block text-decoration-none mb-3">
              <TradeLiteLogo size={24} />
            </Link>
            <p className="text-muted small mb-3">
              Simple trading for everyone.
              <br />
              &copy; {new Date().getFullYear()} TradeLite.
            </p>
          </div>

          <div className="col-6 col-md-4 col-lg-3 tl-footer-links">
            <h6 className="fw-semibold mb-3">Platform</h6>
            <div className="d-flex flex-column">
              <Link to="/about">About TradeLite</Link>
              <Link to="/product">Features</Link>
              <Link to="/pricing">Brokerage Simulator</Link>
              <Link to="/support">Help &amp; Guides</Link>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-3 tl-footer-links">
            <h6 className="fw-semibold mb-3">Support</h6>
            <div className="d-flex flex-column">
              <Link to="/support">Support Portal</Link>
              <Link to="/pricing">Fee Breakdown</Link>
              <Link to="/product">How Simulation Works</Link>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-3 tl-footer-links">
            <h6 className="fw-semibold mb-3">Account</h6>
            <div className="d-flex flex-column">
              <a href={`${DASHBOARD_URL}/signup`}>Open virtual account</a>
              <a href={`${DASHBOARD_URL}/login`}>Sign in to terminal</a>
              <a href={`${DASHBOARD_URL}/login`}>Portfolio &amp; funds</a>
            </div>
          </div>
        </div>

        <div
          className="pt-4 border-top text-muted"
          style={{ fontSize: "12.5px", lineHeight: "1.7" }}
        >
          <p className="mb-1 fw-medium text-dark">
            Inspired by Zerodha. Educational project, no real trading.
          </p>
          <p className="mb-0">
            All stock prices, order executions, and account balances in TradeLite
            are simulated for learning purposes and are not connected to any real
            stock exchange, depository, or payment gateway.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
