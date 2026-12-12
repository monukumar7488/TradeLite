import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center">
        <div className="col-12 col-lg-10">
          <div className="mb-4">
            <img
              src="media/images/homeHero.png"
              alt="TradeLite platform preview"
              className="img-fluid rounded-4 shadow-sm"
              style={{ maxHeight: "420px", objectFit: "contain" }}
            />
          </div>
          <span className="tl-section-eyebrow">Built for modern investors</span>
          <h1 className="display-4 fw-bold tracking-tight mb-3">
            Invest in everything
          </h1>
          <p
            className="lead text-muted mx-auto mb-4"
            style={{ maxWidth: "600px" }}
          >
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more — with transparent pricing.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/signup" className="btn tl-btn-primary px-4 py-2 fs-5">
              Sign up for free
            </Link>
            <Link to="/product" className="btn tl-btn-outline px-4 py-2 fs-5">
              Explore products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
