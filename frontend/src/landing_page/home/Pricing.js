import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-5">
          <span className="tl-section-eyebrow">Zero Hidden Fees</span>
          <h2 className="fw-bold mb-3">Unbeatable pricing</h2>
          <p className="text-muted mb-3">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <Link to="/pricing" className="tl-link-arrow">
            See pricing details <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
        <div className="col-12 col-lg-7">
          <div className="row g-3 text-center">
            <div className="col-12 col-sm-6">
              <div className="tl-card tl-card-hover p-4 h-100">
                <div className="display-5 fw-bold text-primary mb-2">₹0</div>
                <h6 className="fw-semibold mb-1">Equity delivery &amp; MF</h6>
                <p className="text-muted small mb-0">
                  Free equity delivery and direct mutual funds
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="tl-card tl-card-hover p-4 h-100">
                <div className="display-5 fw-bold text-primary mb-2">₹20</div>
                <h6 className="fw-semibold mb-1">Intraday &amp; F&amp;O</h6>
                <p className="text-muted small mb-0">
                  Flat ₹20 or 0.03% per executed order
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
