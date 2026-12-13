import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/education.svg"
            alt="Market learning illustration"
            className="img-fluid"
            style={{ maxWidth: "75%" }}
          />
        </div>
        <div className="col-12 col-lg-6">
          <span className="tl-section-eyebrow">Learn Markets</span>
          <h2 className="fw-bold mb-3">Learn stock trading step by step</h2>
          <p className="text-muted mb-2">
            Explore how equity delivery, average buy prices, P&amp;L
            calculations, and virtual fund balances work inside TradeLite.
          </p>
          <Link to="/product" className="tl-link-arrow mb-4">
            Explore platform guides <i className="fa-solid fa-arrow-right"></i>
          </Link>

          <p className="text-muted mt-4 mb-2">
            Have questions about simulated orders, watchlists, or your demo
            account? Browse common topics in our support portal.
          </p>
          <Link to="/support" className="tl-link-arrow">
            Visit TradeLite Support <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Education;
