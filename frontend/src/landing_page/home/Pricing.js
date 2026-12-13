import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="container py-5">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-5">
          <span className="tl-section-eyebrow">Zero Real Risk</span>
          <h2 className="fw-bold mb-3">Transparent simulated pricing</h2>
          <p className="text-muted mb-3">
            Practice equity trades with zero brokerage in the simulator and use
            our interactive calculator to understand how real-world brokerage
            and taxes work.
          </p>
          <Link to="/pricing" className="tl-link-arrow">
            Try brokerage calculator <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
        <div className="col-12 col-lg-7">
          <div className="row g-3 text-center">
            <div className="col-12 col-sm-6">
              <div className="tl-card tl-card-hover p-4 h-100">
                <div className="display-5 fw-bold text-primary mb-2">₹0</div>
                <h6 className="fw-semibold mb-1">Simulated equity trades</h6>
                <p className="text-muted small mb-0">
                  Zero real money required — trade with virtual INR balance
                </p>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="tl-card tl-card-hover p-4 h-100">
                <div className="display-5 fw-bold text-primary mb-2">₹20</div>
                <h6 className="fw-semibold mb-1">Fee estimator benchmark</h6>
                <p className="text-muted small mb-0">
                  Compare flat ₹20 intraday brokerage estimates in the calculator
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
