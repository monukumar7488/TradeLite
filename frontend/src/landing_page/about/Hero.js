import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center py-4">
        <div className="col-12 col-lg-9 text-center">
          <span className="tl-section-eyebrow">Our Goal</span>
          <h1 className="display-6 fw-bold lh-base">
            Simple trading for everyone.
            <br className="d-none d-md-block" />
            Learn markets with zero financial risk.
          </h1>
        </div>
      </div>

      <div
        className="row g-4 py-5 mt-3 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.05rem" }}
      >
        <div className="col-12 col-md-6 px-md-4">
          <p>
            TradeLite is an educational stock trading simulator built with the
            MERN stack so students and new investors can understand how modern
            trading terminals work without risking real capital.
          </p>
          <p className="mb-0">
            Every account starts with ₹1,00,000 in virtual funds, realistic
            market price ticks every few seconds, and automatic portfolio and
            cash-balance tracking.
          </p>
        </div>
        <div className="col-12 col-md-6 px-md-4">
          <p>
            Instead of cluttered screens, TradeLite focuses on the core
            building blocks of investing: live watchlists, order execution,
            holdings valuation, and clear P&amp;L charts.
          </p>
          <p className="mb-0">
            Explore our{" "}
            <Link to="/product" className="text-decoration-none fw-semibold">
              platform tools
            </Link>{" "}
            or launch the terminal to start practicing.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
