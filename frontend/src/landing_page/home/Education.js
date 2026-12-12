import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-12 col-lg-6 text-center">
          <img
            src="media/images/education.svg"
            alt="Market education"
            className="img-fluid"
            style={{ maxWidth: "75%" }}
          />
        </div>
        <div className="col-12 col-lg-6">
          <span className="tl-section-eyebrow">Learn Markets</span>
          <h2 className="fw-bold mb-3">Free and open market education</h2>
          <p className="text-muted mb-2">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <Link to="/product" className="tl-link-arrow mb-4">
            Varsity <i className="fa-solid fa-arrow-right"></i>
          </Link>

          <p className="text-muted mt-4 mb-2">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <Link to="/support" className="tl-link-arrow">
            TradingQ&amp;A <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Education;
